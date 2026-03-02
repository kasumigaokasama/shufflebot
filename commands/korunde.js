const { SlashCommandBuilder } = require("discord.js");
const { koRundeErstellen } = require("../utils/randomizer");
const { koRundeEmbed } = require("../utils/embedBuilder");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("korunde")
    .setDescription("Lost KO-Runden-Paarungen aus ⚔️")
    .addIntegerOption((option) =>
      option
        .setName("teilnehmer")
        .setDescription("Anzahl der Teilnehmer (muss gerade sein)")
        .setRequired(true)
        .setMinValue(2)
        .setMaxValue(256)
    ),

  async execute(interaction) {
    const teilnehmer = interaction.options.getInteger("teilnehmer");

    // Validierung: Gerade Zahl?
    if (teilnehmer % 2 !== 0) {
      return interaction.reply({
        content:
          "❌ **Fehler:** Für eine KO-Runde brauchst du eine gerade Anzahl an Teilnehmern!\n" +
          `Du hast ${teilnehmer} angegeben. Versuch es mit ${teilnehmer - 1} oder ${teilnehmer + 1}.`,
        ephemeral: true,
      });
    }

    // Paarungen erstellen
    const paarungen = koRundeErstellen(teilnehmer);

    // Embed erstellen und senden
    const embed = koRundeEmbed(paarungen, teilnehmer);

    await interaction.reply({ embeds: [embed] });
  },
};