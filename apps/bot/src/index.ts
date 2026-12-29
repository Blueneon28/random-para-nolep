import { ChannelType, Client, Events, GatewayIntentBits, PermissionFlagsBits as Can, type TextChannel } from "discord.js";
import { panel } from "./text";
import { door, OPEN, verifier } from "./verify";

const need = (name: string) => process.env[name]?.trim() || stop(`${name} belum diisi, lihat .env.example`);
function stop(why: string): never {
  console.error(why);
  process.exit(1);
}

const token = need("DISCORD_TOKEN"), role = need("MEMBER_ROLE_ID"), start = need("START_CHANNEL_ID"), ask = need("ASK_CHANNEL_ID");
const doorId = need("VERIFY_CHANNEL_ID"), welcomeId = need("WELCOME_CHANNEL_ID");
/** What a new member must never get from a role that is handed out by a button. */
const TOO_MUCH = [Can.Administrator, Can.ManageGuild, Can.ManageRoles, Can.ManageChannels, Can.ManageMessages, Can.ManageWebhooks, Can.KickMembers, Can.BanMembers, Can.ModerateMembers, Can.MentionEveryone];

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

async function channel(id: string, name: string, needs: bigint[]): Promise<TextChannel> {
  const found = await client.channels.fetch(id).catch(() => null);
  if (found?.type !== ChannelType.GuildText) stop(`${name} bukan channel teks yang bisa dilihat bot.`);
  const missing = found.permissionsFor(client.user!)?.missing(needs) ?? ["semua izin"];
  if (missing.length) stop(`Di #${found.name}, bot belum punya izin: ${missing.join(", ")}`);
  return found;
}

client.once(Events.ClientReady, async () => {
  try {
    const entry = await channel(doorId, "VERIFY_CHANNEL_ID", [Can.ViewChannel, Can.SendMessages, Can.ReadMessageHistory]);
    const hall = await channel(welcomeId, "WELCOME_CHANNEL_ID", [Can.ViewChannel, Can.SendMessages]);
    const { guild } = entry, given = await guild.roles.fetch(role), me = await guild.members.fetchMe();
    if (hall.guildId !== guild.id) stop("VERIFY_CHANNEL_ID dan WELCOME_CHANNEL_ID ada di server yang berbeda.");
    if (!given) stop("MEMBER_ROLE_ID nggak ada di server ini.");
    if (!me.permissions.has(Can.ManageRoles)) stop("Bot belum punya izin Manage Roles.");
    if (!given.editable) stop(`Role bot harus berada di atas role ${given.name}.`);
    if (given.permissions.any(TOO_MUCH)) stop(`Role ${given.name} punya izin pengurus. Cabut dulu, karena semua orang yang lolos akan mendapatkannya.`);

    const answer = verifier({ role, start, ask, welcome: (content, who) => hall.send({ content, allowedMentions: { users: [who] } }) });
    client.on(Events.InteractionCreate, (event) => {
      if (event.isButton() && event.inCachedGuild() && event.guildId === guild.id) answer(event).catch((error) => console.error("Tombol gagal dijawab:", error));
    });

    // Restarting must not leave a second panel.
    const recent = await entry.messages.fetch({ limit: 50 });
    const there = recent.some((message) => message.author.id === me.id && JSON.stringify(message.components).includes(OPEN));
    if (!there) await entry.send({ content: panel, components: [door()] });
    console.log(`Moci siap di ${guild.name}.`);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
});
client.on(Events.Error, (error) => console.error("Sambungan Discord:", error));
for (const signal of ["SIGINT", "SIGTERM"] as const) process.once(signal, () => client.destroy().finally(() => process.exit(0)));

await client.login(token).catch((error) => stop(`Nggak bisa masuk ke Discord: ${error.message}`));
