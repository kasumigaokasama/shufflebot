/**
 * Dieses Script registriert die Slash-Commands bei Discord.
 * Einmal ausführen mit: node deploy-commands.js
 * Danach nur noch ausführen wenn sich Commands ändern.
 */
require("dotenv").config();
const { REST, Routes } = require("discord.js");
const fs = require("node:fs");
const path = require("node:path");

const commands = [];
const commandsPath = path.join(__dirname, "commands");
const commandFiles = fs
  .readdirSync(commandsPath)
  .filter((file) => file.endsWith(".js"));

for (const file of commandFiles) {
  const command = require(path.join(commandsPath, file));
  if ("data" in command && "execute" in command) {
    commands.push(command.data.toJSON());
    console.log(`✅ Command geladen: /${command.data.name}`);
  } else {
    console.log(`⚠️ Command ${file} fehlt "data" oder "execute" – übersprungen.`);
  }
}

const rest = new REST().setToken(process.env.BOT_TOKEN);

(async () => {
  try {
    console.log(`\n🔄 Registriere ${commands.length} Slash-Commands...`);

    // Guild-spezifisch (sofort aktiv, gut zum Testen)
    if (process.env.GUILD_ID) {
      const data = await rest.put(
        Routes.applicationGuildCommands(
          process.env.CLIENT_ID,
          process.env.GUILD_ID
        ),
        { body: commands }
      );
      console.log(`✅ ${data.length} Commands auf Server registriert (sofort aktiv)!`);
    } else {
      // Global (kann bis zu 1 Stunde dauern)
      const data = await rest.put(
        Routes.applicationCommands(process.env.CLIENT_ID),
        { body: commands }
      );
      console.log(`✅ ${data.length} Commands global registriert (kann bis zu 1h dauern).`);
    }
  } catch (error) {
    console.error("❌ Fehler beim Registrieren:", error);
  }
})();