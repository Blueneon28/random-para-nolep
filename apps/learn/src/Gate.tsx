import { useEffect, useState } from "react";
import { AdminPage } from "./Admin";
import { drafts } from "./drafts";
import { ActionButton, Alert, Bar, Board, Field, NavLink, Screen, Submit, useForm } from "./Form";
import { account, Refused, useAccount } from "./lib/account";
import { bi as biStatic, useBi } from "./lib/lang";
import { leave, sync, useSync } from "./lib/sync";
import { progressOf } from "./lib/progress";
import { useJournal } from "./lib/useJournal";
import { PhotoPicker } from "./PhotoPicker";
import { Profile } from "./Profile";
import css from "./Profile.module.css";
import { ProjectPage } from "./Proyek";
import { Steps } from "./Side";
import { StuckList } from "./StuckList";
import { go, to } from "./lib/route";

const ROUTES = ["masuk", "daftar", "lupa", "atur-ulang", "kenalan", "akun", "proyek", "admin"] as const;
type Name = (typeof ROUTES)[number];
const nameOf = (route: string) => ROUTES.find((name) => name === route.split("/")[0]);
export const isGate = (route: string) => !!nameOf(route);

/** Everything about having an account. Each screen sends people on once it no longer applies to them. */
export function Gate({ route }: { route: string }) {
  const bi = useBi();
  const name = nameOf(route)!;
  const { status, user } = useAccount();
  const inside = ["kenalan", "akun", "proyek", "admin"].includes(name);
  const away = status !== "ready" ? null
    : inside && !user ? to("masuk")
    : user && !user.username && name !== "kenalan" ? to("kenalan")
    : user?.username && !["akun", "atur-ulang", "proyek", "admin"].includes(name) ? (name === "masuk" && user.admin && drafts.any() ? to("admin") : to(""))
    : null;
  useEffect(() => { if (away) go(away, { replace: true }); }, [away]);
  if (status === "loading" || away) return <div className="home gate"><Bar /><main><div className="form"><p role="status">{bi("Sebentar...", "Just a moment...")}</p></div></main></div>;
  if (status === "off") return <Off />;
  if (name === "daftar") return <Signup />;
  if (name === "lupa") return <Forgot />;
  if (name === "atur-ulang") return <Reset token={route.split("/")[1] ?? ""} />;
  if (name === "kenalan") return <Meet />;
  if (name === "proyek") return <ProjectPage key={user!.id} trunk={route.split("/")[1] ?? ""} />;
  if (name === "admin") return route === "admin/nyangkut" ? <StuckList key={user!.id} /> : <AdminPage key={user!.id} />;
  if (name === "akun") return <Mine />;
  const came = route.split("/")[1] ?? "";
  return came === "google-sambung" ? <Join /> : <Login came={came} />;
}

function Off() {
  const bi = useBi();
  const [busy, setBusy] = useState(false), [tries, setTries] = useState(0);
  const again = async () => { setBusy(true); await account.load(); setBusy(false); setTries((count) => count + 1); };
  return (
    <Screen name="off" tone="ulang" mark="?" pose="tanya" title={bi("Akun belum bisa dibuka", "Accounts aren't available right now")} head={bi("Main tetap jalan", "You can still play")} detail={<p>{bi("Progresmu tersimpan di browser ini.", "Your progress stays saved in this browser.")}</p>}>
      <Board action={<ActionButton busy={busy} onClick={again}>{bi("Coba lagi", "Try again")}</ActionButton>} more={<NavLink href={to("")}>{bi("Balik ke menu", "Back to menu")}</NavLink>}>
        <p>{bi("Servernya nggak menjawab. Progresmu nggak hilang, dan kamu tetap bisa main.", "The server isn't responding. Your progress is safe and you can keep playing.")}</p>
        <p role="status">{tries > 0 && !busy && bi("Masih belum menjawab. Coba lagi beberapa menit lagi.", "Still no answer. Try again in a few minutes.")}</p>
      </Board>
    </Screen>
  );
}

const mailError = (email: string) => (!email ? biStatic("Tulis emailmu dulu.", "Enter your email first.") : /^\S+@\S+\.\S+$/.test(email) ? undefined : biStatic("Alamatnya belum lengkap. Contoh: nama@email.com", "That doesn't look like a full email. Example: name@email.com"));
const passError = (password: string) => (password.length < 8 ? biStatic(`Baru ${password.length} huruf. Minimal 8.`, `Only ${password.length} characters. At least 8 needed.`) : password.length > 128 ? biStatic("Kepanjangan. Maksimal 128 huruf.", "Too long. Maximum 128 characters.") : undefined);

/** Google's own mark and wording, as its sign-in rules ask. */
const Google = () => {
  const bi = useBi();
  const { google } = useAccount();
  return google && <>
    <a className="google" href="/api/google/start">
      <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" /><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" /><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" /><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" /></svg>
      {bi("Lanjutkan dengan Google", "Continue with Google")}
    </a>
    <p className="or">{bi("atau pakai email", "or use email")}</p>
  </>;
};
/** Why Google sent someone back here without signing them in. The server picks the case, in apps/api/src/google.rs. */
const GOOGLE_SAYS: Record<string, () => string> = {
  "google-gagal": () => biStatic("Masuk lewat Google belum berhasil. Coba lagi, atau pakai email dan kata sandi.", "Google sign-in didn't work. Try again, or use email and password."),
  "google-sering": () => biStatic("Kebanyakan percobaan. Tunggu beberapa menit, lalu coba lagi.", "Too many attempts. Wait a few minutes and try again."),
};
/** The way to the other of the two screens, under the form, where people look for it. */
const Other = ({ ask, href, children }: { ask: string; href: string; children: string }) => <p>{ask} <NavLink href={href}>{children}</NavLink></p>;

function Signup() {
  const bi = useBi();
  const all = useJournal(), { made, passed } = progressOf(all);
  const { errors, busy, props } = useForm((read) => ({ email: mailError(read("email")), password: passError(read("password")) }), (read) => account.signup(read("email"), read("password")),
    (code) => (code === 409 ? { email: biStatic("Email ini nggak bisa dipakai daftar. Kalau sudah punya akun, masuk saja.", "This email can't be used to sign up. If you already have an account, sign in instead.") } : {}));
  return (
    <Screen name="daftar" tone="lanjut" mark={`${passed.size}/${made.length}`} pose="sapa" title={all.length ? bi("Simpan progresmu", "Save your progress") : bi("Bikin akun", "Create account")}
      head={all.length ? bi("Ini yang disimpan", "What gets saved") : bi("Mulai dari nol", "Start from zero")} detail={<><p>{all.length ? bi(`${passed.size} dari ${made.length} materi lulus, plus catatanmu.`, `${passed.size} of ${made.length} lessons passed, plus your notes.`) : bi("Main dulu tanpa akun juga boleh.", "You can also play without an account first.")}</p>{all.length > 0 && <Steps at={passed.size} of={made.length} />}</>}>
      <Board form={props} action={<Submit busy={busy}>{bi("Bikin akun", "Create account")}</Submit>} more={<Other ask={bi("Sudah punya akun?", "Already have an account?")} href={to("masuk")}>{bi("Masuk", "Sign in")}</Other>}>
        <Google />
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
        <Field label={bi("Kata sandi", "Password")} name="password" type="password" autoComplete="new-password" hint={bi("Minimal 8 huruf. Kalimat pendek juga boleh.", "At least 8 characters. A short phrase works great.")} error={errors.password} />
        <Alert>{errors.form}</Alert>
      </Board>
    </Screen>
  );
}

function Login({ came = "" }: { came?: string }) {
  const bi = useBi();
  const { errors, busy, props } = useForm((read) => ({ email: mailError(read("email")), password: read("password") ? undefined : biStatic("Tulis kata sandimu dulu.", "Enter your password first.") }), (read) => account.login(read("email"), read("password")),
    (code) => (code === 401 ? { form: biStatic("Email atau kata sandinya nggak cocok.", "Email or password doesn't match.") } : {}));
  return (
    <Screen name="masuk" tone="peta" mark={bi("Hai", "Hi")} pose="keren" title={bi("Masuk", "Sign in")}
      head={bi("Main tanpa akun bisa", "No account required")} detail={<p>{bi("Akun cuma buat menyimpan progres dan pindah perangkat.", "Accounts are only for saving progress and switching devices.")}</p>}>
      <Board form={props} action={<Submit busy={busy}>{bi("Masuk", "Sign in")}</Submit>} more={<><NavLink href={to("lupa")}>{bi("Lupa kata sandi", "Forgot password")}</NavLink><Other ask={bi("Belum punya akun?", "No account yet?")} href={to("daftar")}>{bi("Bikin akun", "Create account")}</Other></>}>
        {drafts.any() && <p role="status">{bi("Kamu sudah keluar dari akun. Catatan proyek yang belum kamu kirim masih ada di tab ini. Masuk lagi untuk melanjutkannya.", "You've been signed out. Unsent project notes are still in this tab. Sign in again to continue.")}</p>}
        <Alert>{Object.hasOwn(GOOGLE_SAYS, came) && GOOGLE_SAYS[came]!()}</Alert>
        <Google />
        <Field label="Email" name="email" type="email" autoComplete="username" error={errors.email} />
        <Field label={bi("Kata sandi", "Password")} name="password" type="password" autoComplete="current-password" error={errors.password} />
        <Alert>{errors.form}</Alert>
      </Board>
    </Screen>
  );
}

/** Someone Google vouched for, whose address already has an account with a password. That password joins the two. */
function Join() {
  const bi = useBi();
  /** Not known yet, the address, or null once the ten minutes are over. */
  const [email, setEmail] = useState<string | null>();
  useEffect(() => { account.waiting().then((one) => setEmail(one.email), () => setEmail(null)); }, []);
  const { errors, busy, props } = useForm((read) => ({ password: read("password") ? undefined : biStatic("Tulis kata sandimu dulu.", "Enter your password first.") }), async (read) => {
    try { await account.join(read("password")); } catch (error) {
      if (error instanceof Refused && error.code === 410) return setEmail(null);
      throw error;
    }
  }, (code) => (code === 401 ? { password: biStatic("Kata sandinya nggak cocok.", "That password doesn't match.") } : code === 409 ? { form: biStatic("Akun ini sudah tersambung ke akun Google lain.", "This account is already linked to another Google account.") } : {}));
  return (
    <Screen name="sambung" tone="lanjut" mark="+" pose="fokus" title={bi("Sambungkan Google", "Link Google")} told head={bi("Cukup sekali", "Just once")} detail={<p>{bi("Habis ini kamu bisa masuk pakai Google atau kata sandi.", "After this you can sign in with either Google or your password.")}</p>}>
      <Board form={props} action={email === null ? <NavLink variant="primary" href={to("masuk")}>{bi("Balik ke Masuk", "Back to Sign in")}</NavLink> : <Submit busy={busy}>{bi("Sambungkan", "Link")}</Submit>}
        more={email !== null && <><NavLink href={to("lupa")}>{bi("Lupa kata sandi", "Forgot password")}</NavLink><NavLink href={to("masuk")}>{bi("Batal", "Cancel")}</NavLink></>}>
        <div role="status">
          {email === undefined && <p>{bi("Sebentar...", "Just a moment...")}</p>}
          {email === null && <p>{bi("Waktunya habis. Ulangi dari tombol Google di layar Masuk.", "Time expired. Start again from the Google button on Sign in.")}</p>}
        </div>
        {email && <>
          <p>{bi(<><b>{email}</b> sudah punya akun di sini. Tulis kata sandi akun itu, dan Google-mu tersambung ke sana.</>, <><b>{email}</b> already has an account here. Enter its password to link your Google account.</>)}</p>
          <Field label={bi("Kata sandi", "Password")} name="password" type="password" autoComplete="current-password" error={errors.password} />
          <Alert>{errors.form}</Alert>
        </>}
      </Board>
    </Screen>
  );
}

function Forgot() {
  const bi = useBi();
  const [sent, setSent] = useState("");
  const { errors, busy, props } = useForm((read) => ({ email: mailError(read("email")) }), async (read) => { await account.forgot(read("email")); setSent(read("email")); }, () => ({}));
  return (
    <Screen name="lupa" tone="ulang" mark="***" pose="tanya" title={bi("Lupa kata sandi", "Forgot password")} bar={<a href={to("masuk")}>{bi("Masuk", "Sign in")}</a>}
      head={bi("Lupa itu wajar", "Happens to everyone")} detail={<p>{bi("Progresmu tetap ada. Yang diganti cuma kata sandinya.", "Your progress stays intact. Only the password changes.")}</p>}>
      <Board form={props} action={sent ? <NavLink variant="primary" href={to("masuk")}>{bi("Balik ke Masuk", "Back to Sign in")}</NavLink> : <Submit busy={busy}>{bi("Kirim tautan", "Send link")}</Submit>}>
        <div role="status">{sent && <p>{bi(<>Kalau <b>{sent}</b> terdaftar, tautannya sampai dalam beberapa menit. Nggak ada? Cek folder spam. Nggak ada juga? Mungkin kamu daftar pakai email lain.</>, <>If <b>{sent}</b> is registered, a link will arrive in a few minutes. Don't see it? Check spam, or maybe you signed up with another email.</>)}</p>}</div>
        {!sent && <>
          <p>{bi("Kami kirim tautan buat bikin kata sandi baru.", "We'll send a link to set a new password.")}</p>
          <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
          <Alert>{errors.form}</Alert>
        </>}
      </Board>
    </Screen>
  );
}

function Reset({ token }: { token: string }) {
  const bi = useBi();
  const [state, setState] = useState<"ask" | "done" | "stale">("ask");
  const { errors, busy, props } = useForm((read) => ({ password: passError(read("password")) }), async (read) => {
    try { await account.reset(token, read("password")); } catch (error) {
      if (error instanceof Refused && error.code === 410) return setState("stale");
      throw error;
    }
    setState("done");
    // Changing it signs every device out, this one too.
    await account.load();
  }, () => ({}));
  return (
    <Screen name="atur-ulang" tone="lanjut" mark="***" pose="fokus" title={bi("Kata sandi baru", "New password")} told head={bi("Semua perangkat keluar", "All devices signed out")} detail={<p>{bi("Habis ini kamu masuk lagi pakai kata sandi baru.", "After this, sign in again with your new password.")}</p>}>
      <Board form={props} action={state === "ask" ? <Submit busy={busy}>{bi("Ganti kata sandi", "Change password")}</Submit> : <NavLink variant="primary" href={state === "done" ? to("masuk") : to("lupa")}>{state === "done" ? bi("Masuk", "Sign in") : bi("Minta tautan baru", "Request a new link")}</NavLink>}>
        <div role="status">
          {state === "done" && <p>{bi("Kata sandinya sudah diganti.", "Your password has been changed.")}</p>}
          {state === "stale" && <p>{bi("Tautan ini sudah dipakai atau kedaluwarsa. Minta yang baru.", "This link was already used or expired. Request a new one.")}</p>}
        </div>
        {state === "ask" && <>
          <Field label={bi("Kata sandi baru", "New password")} name="password" type="password" autoComplete="new-password" hint={bi("Minimal 8 huruf. Kalimat pendek juga boleh.", "At least 8 characters. A short phrase works great.")} error={errors.password} />
          <Alert>{errors.form}</Alert>
        </>}
      </Board>
    </Screen>
  );
}

function Meet() {
  const bi = useBi();
  const { errors, busy, props } = useForm((read) => ({ username: /^[a-z0-9_]{3,20}$/i.test(read("username")) ? undefined : biStatic("Pakai 3 sampai 20 huruf, angka, atau garis bawah. Tanpa spasi.", "Use 3 to 20 letters, numbers, or underscores. No spaces.") }), (read) => account.username(read("username").toLowerCase()),
    (code) => (code === 409 ? { username: biStatic("Sudah dipakai orang lain. Coba yang lain.", "Already taken. Try another one.") } : {}));
  return (
    <Screen name="kenalan" tone="catatan" mark="@" pose="fokus" title={bi("Mau dipanggil apa?", "What should we call you?")} told
      head={bi("Yang dilihat orang", "What others see")} detail={<p>{bi("Cuma username dan foto. Emailmu nggak pernah ditampilkan.", "Only your username and photo. Your email is never shown.")}</p>}>
      {/* The photo stays outside the form, or Enter while cropping would send the name. */}
      <Board action={<Submit busy={busy} form="meet">{bi("Pakai ini", "Use this")}</Submit>}>
        <PhotoPicker />
        <form {...props} id="meet">
          <Field label="Username" name="username" maxLength={20} autoComplete="off" hint={bi("Nggak harus nama asli.", "Doesn't have to be your real name.")} error={errors.username} />
          <Alert>{errors.form}</Alert>
        </form>
      </Board>
    </Screen>
  );
}

function Mine() {
  const bi = useBi();
  const { user } = useAccount();
  const all = useJournal(), { made, passed } = progressOf(all);
  const [error, setError] = useState(""), [going, setGoing] = useState(false), state = useSync();
  const out = async () => {
    if (going) return;
    setGoing(true); setError("");
    const undo = drafts.forget();
    try { await leave(); } catch { undo(); setError(bi("Belum keluar. Progresmu harus tersimpan dulu, tapi servernya nggak menjawab. Coba lagi.", "Not signed out yet. Your progress has to sync first, but the server didn't respond. Try again.")); setGoing(false); }
  };
  return (
    <Screen name="akun" tone="peta" mark={`${passed.size}/${made.length}`} pose="keren" title={user!.username!} bar={<a href={to("")}>Menu</a>} told
      head={bi("Progresmu", "Your progress")} detail={<><p>{bi(`${passed.size} dari ${made.length} materi lulus`, `${passed.size} of ${made.length} lessons passed`)}</p><Steps at={passed.size} of={made.length} /></>}>
      <div className={css.card} data-board>
        <div><PhotoPicker />{user!.admin && <><a className="textlink" href={to("admin")}>{bi("Periksa kiriman proyek", "Review project submissions")}</a><a className="textlink" href={to("admin/nyangkut")}>{bi("Lihat orang nyangkut", "View stuck reports")}</a></>}</div>
        <Profile />
        <section aria-labelledby="p-akun">
          <h2 id="p-akun">{bi("Akun", "Account")}</h2>
          <p className={css.mail}><span>{bi("Email, cuma kamu yang lihat", "Email, only visible to you")}</span>{user!.email}</p>
          <p role="status">{{ idle: bi("Progresmu sudah tersimpan di akun.", "Your progress is saved to your account."), busy: bi("Menyimpan progres...", "Saving progress..."), waiting: bi("Progres terbarumu masih di browser ini.", "Your latest progress is still only in this browser.") }[state]} {state === "waiting" && <button type="button" className="textlink" onClick={() => sync().catch(() => {})}>{bi("Kirim sekarang", "Sync now")}</button>}</p>
          <Alert>{error}</Alert>
          <button type="button" className="quiet" aria-disabled={going} onClick={out}>{going ? bi("Sebentar...", "Just a moment...") : bi("Keluar dari akun", "Sign out")}</button>
          <p className="tip">{bi("Setelah keluar, browser ini kosong lagi. Progresmu kembali waktu kamu masuk.", "Signing out clears this browser. Your progress returns when you sign back in.")}</p>
        </section>
      </div>
    </Screen>
  );
}
