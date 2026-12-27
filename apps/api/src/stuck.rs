//! Where learners get stuck. "This part confuses me" comes from anyone, also without an account, and who sent it is never kept.
//! An admin sees that next to what the progress of accounts tells, always as numbers and never as a person.
use std::{collections::HashMap, time::Duration};

use axum::{Json, extract::State, http::StatusCode};
use chrono::{DateTime, SecondsFormat, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use uuid::Uuid;

use crate::{App, account::Admin, error::Error, limit::From};

#[derive(Deserialize)]
#[cfg_attr(test, derive(ts_rs::TS), ts(export))]
pub struct NewStuck {
    /// Made by the browser. The same one again adds nothing.
    pub id: String,
    pub lesson: String,
    /// Which step, counted from 0.
    pub part: i32,
    pub stage: Option<String>,
    pub note: Option<String>,
}

/// Blank counts as not given.
fn words(raw: Option<String>, most: usize) -> Result<Option<String>, Error> {
    let text = raw.unwrap_or_default().replace('\0', "").trim().to_owned();
    if text.chars().count() > most { return Err(Error::Bad); }
    Ok(Some(text).filter(|text| !text.is_empty()))
}

pub async fn send(State(app): State<App>, From(address): From, Json(new): Json<NewStuck>) -> Result<StatusCode, Error> {
    let hour = Duration::from_secs(3600);
    // The address only lives in the counter, in memory.
    app.limits.check(format!("stuck {address}"), 30, hour)?;
    let id = Uuid::try_parse(&new.id).map_err(|_| Error::Bad)?;
    let lesson = words(Some(new.lesson), 64)?.ok_or(Error::Bad)?;
    let (stage, note) = (words(new.stage, 64)?, words(new.note, 300)?);
    if !(0..=1000).contains(&new.part) { return Err(Error::Bad); }
    // After the checks, so nonsense cannot use up the day for everyone.
    app.limits.check("stuck".into(), 1000, 24 * hour)?;
    sqlx::query("INSERT INTO stuck (id, lesson, part, stage, note) VALUES ($1, $2, $3, $4, $5) ON CONFLICT (id) DO NOTHING")
        .bind(id).bind(lesson).bind(new.part).bind(stage).bind(note).execute(&app.db).await?;
    Ok(StatusCode::NO_CONTENT)
}

/// One lesson, with the places where it goes wrong. People are counted, not presses. Only reports have no person to count.
#[derive(Serialize, Default)]
#[cfg_attr(test, derive(ts_rs::TS), ts(export))]
pub struct StuckLesson {
    pub lesson: String,
    pub started: i32,
    pub finished: i32,
    pub stopped: Vec<Stopped>,
    pub missed: Vec<Missed>,
    pub hints: Vec<Hinted>,
    pub reports: Vec<Reported>,
    pub notes: Vec<Note>,
}
/// Not played for a day, and never finished.
#[derive(Serialize, FromRow)]
#[cfg_attr(test, derive(ts_rs::TS), ts(export))]
pub struct Stopped { #[serde(skip)] lesson: String, pub part: i32, pub people: i32 }
#[derive(Serialize, FromRow)]
#[cfg_attr(test, derive(ts_rs::TS), ts(export))]
pub struct Missed { #[serde(skip)] lesson: String, pub scene: String, pub thought: String, pub truth: Option<String>, pub people: i32 }
#[derive(Serialize, FromRow)]
#[cfg_attr(test, derive(ts_rs::TS), ts(export))]
pub struct Hinted { #[serde(skip)] lesson: String, pub scene: String, pub people: i32 }
#[derive(Serialize, FromRow)]
#[cfg_attr(test, derive(ts_rs::TS), ts(export))]
pub struct Reported { #[serde(skip)] lesson: String, pub part: i32, pub stage: Option<String>, pub times: i32 }
#[derive(Serialize)]
#[cfg_attr(test, derive(ts_rs::TS), ts(export))]
pub struct Note { pub part: i32, pub stage: Option<String>, pub note: String, pub sent_at: String }

/// `learning` is what people did up to the first time they finished a lesson. What comes after that is practice.
/// Admins try things out, and exams and projects have no steps to get stuck in.
macro_rules! learning {
    ($rest:literal) => { concat!(
        "WITH passes AS (SELECT user_id, lesson, min(at) AS at FROM events WHERE kind = 'passed' GROUP BY user_id, lesson),
         learners AS (SELECT id FROM users WHERE NOT admin),
         learning AS (SELECT e.* FROM events e JOIN learners l ON l.id = e.user_id LEFT JOIN passes p USING (user_id, lesson)
           WHERE lesson !~ '^(ujian|proyek)-' AND (p.at IS NULL OR e.at <= p.at)),
         left_at AS (SELECT p.* FROM places p JOIN learners l ON l.id = p.user_id WHERE part > 0 AND lesson !~ '^(ujian|proyek)-') ", $rest) };
}

pub async fn overview(State(app): State<App>, _: Admin) -> Result<Json<Vec<StuckLesson>>, Error> {
    let db = &app.db;
    // Anyone can send a report with a made-up lesson. Those have no players, so they are what falls off the end.
    let lessons: Vec<(String, i32, i32)> = sqlx::query_as(learning!(
        "SELECT lesson, count(DISTINCT user_id)::int, count(DISTINCT user_id) FILTER (WHERE done)::int FROM (
           SELECT lesson, user_id, kind = 'passed' AS done FROM learning UNION ALL SELECT lesson, user_id, false FROM left_at UNION ALL SELECT DISTINCT lesson, NULL::uuid, false FROM stuck) AS seen
         GROUP BY lesson ORDER BY 2 DESC, lesson LIMIT 200")).fetch_all(db).await?;
    let stopped: Vec<Stopped> = sqlx::query_as(learning!(
        "SELECT lesson, part, count(*)::int AS people FROM left_at LEFT JOIN passes USING (user_id, lesson)
         WHERE passes.at IS NULL AND changed_at < now() - interval '1 day' GROUP BY lesson, part ORDER BY people DESC, part")).fetch_all(db).await?;
    let missed: Vec<Missed> = sqlx::query_as(learning!(
        "SELECT lesson, scene, thought, truth, people FROM (
           SELECT lesson, scene, thought, truth, count(DISTINCT user_id)::int AS people, row_number() OVER (PARTITION BY lesson ORDER BY count(DISTINCT user_id) DESC, scene, thought, truth) AS nth
           FROM learning WHERE kind = 'guess' AND ok IS NOT TRUE AND btrim(thought) <> '' GROUP BY lesson, scene, thought, truth) AS ranked
         WHERE nth <= 5 ORDER BY lesson, nth")).fetch_all(db).await?;
    let hints: Vec<Hinted> = sqlx::query_as(learning!(
        "SELECT lesson, scene, count(DISTINCT user_id)::int AS people FROM learning WHERE kind = 'hint' GROUP BY lesson, scene ORDER BY people DESC, scene")).fetch_all(db).await?;
    let reports: Vec<Reported> = sqlx::query_as("SELECT lesson, part, stage, count(*)::int AS times FROM stuck GROUP BY lesson, part, stage ORDER BY times DESC, part").fetch_all(db).await?;
    let notes: Vec<(String, i32, Option<String>, String, DateTime<Utc>)> = sqlx::query_as(
        "SELECT lesson, part, stage, note, sent_at FROM (SELECT *, row_number() OVER (PARTITION BY lesson ORDER BY sent_at DESC, id) AS nth FROM stuck WHERE note IS NOT NULL) AS ranked
         WHERE nth <= 20 ORDER BY lesson, nth").fetch_all(db).await?;

    let place: HashMap<String, usize> = lessons.iter().enumerate().map(|(i, one)| (one.0.clone(), i)).collect();
    let mut all: Vec<StuckLesson> = lessons.into_iter().map(|(lesson, started, finished)| StuckLesson { lesson, started, finished, ..Default::default() }).collect();
    for one in stopped { if let Some(&i) = place.get(&one.lesson) { all[i].stopped.push(one); } }
    for one in missed { if let Some(&i) = place.get(&one.lesson) { all[i].missed.push(one); } }
    for one in hints { if let Some(&i) = place.get(&one.lesson) { all[i].hints.push(one); } }
    for one in reports { if let Some(&i) = place.get(&one.lesson) { all[i].reports.push(one); } }
    for (lesson, part, stage, note, at) in notes {
        if let Some(&i) = place.get(&lesson) { all[i].notes.push(Note { part, stage, note, sent_at: at.to_rfc3339_opts(SecondsFormat::Millis, true) }); }
    }
    Ok(Json(all))
}
