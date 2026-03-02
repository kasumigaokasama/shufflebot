require("dotenv").config();
const fs = require("node:fs");
const path = require("node:path");
const { Client, Collection, GatewayIntentBits, Events } = require("discord.js");

// ─── Bot Client erstellen ───
const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

// ─── Commands laden ───
client.commands = new Collection();
const commandsPath = path.join(__dirname, "commands");
const commandFiles = fs
  .readdirSync(commandsPath)
  .filter((file) => file.endsWith(".js"));

for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  const command = require(filePath);
  if ("data" in command && "execute" in command) {
    client.commands.set(command.data.name, command);
    console.log(`📦 Command geladen: /${command.data.name}`);
  }
}

// ─── Bot ist online ───
client.once(Events.ClientReady, (readyClient) => {
  console.log("═══════════════════════════════════════");
  console.log(`🏆 Turnier-Bot ist online!`);
  console.log(`🤖 Eingeloggt als: ${readyClient.user.tag}`);
  console.log(`📡 Auf ${readyClient.guilds.cache.size} Server(n)`);
  console.log("═══════════════════════════════════════");
  console.log("\nVerfügbare Commands:");
  console.log("  /auslosung  – Gruppenauslosung");
  console.log("  /korunde    – KO-Runden-Paarungen");
  console.log("\n⏳ Warte auf Befehle...\n");
});

// ─── Slash-Commands verarbeiten ───
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);

  if (!command) {
    console.error(`❌ Command nicht gefunden: ${interaction.commandName}`);
    return;
  }

  try {
    console.log(
      `⚡ ${interaction.user.tag} nutzt /${interaction.commandName} in #${interaction.channel.name}`
    );
    await command.execute(interaction);
  } catch (error) {
    console.error(`❌ Fehler bei /${interaction.commandName}:`, error);

    const errorMsg = {
      content: "❌ Da ist etwas schiefgelaufen! Versuch es nochmal.",
      ephemeral: true,
    };

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(errorMsg);
    } else {
      await interaction.reply(errorMsg);
    }
  }
});

// ─── Bot starten ───
client.login(process.env.BOT_TOKEN);