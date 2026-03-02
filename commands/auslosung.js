const { SlashCommandBuilder } = require("discord.js");
const { gruppenErstellen } = require("../utils/randomizer");
const { auslosungEmbed } = require("../utils/embedBuilder");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("auslosung")
    .setDescription("Lost Teilnehmer zufällig in Gruppen aus 🏆")
    .addIntegerOption((option) =>
      option
        .setName("teilnehmer")
        .setDescription("Anzahl der Teilnehmer")
        .setRequired(true)
        .setMinValue(2)
        .setMaxValue(256)
    )
    .addIntegerOption((option) =>
      option
        .setName("gruppen")
        .setDescription("Anzahl der Gruppen")
        .setRequired(true)
        .setMinValue(2)
        .setMaxValue(64)
    ),

  async execute(interaction) {
    const teilnehmer = interaction.options.getInteger("teilnehmer");
    const gruppen = interaction.options.getInteger("gruppen");

    // Validierung: Mehr Gruppen als Teilnehmer?
    if (gruppen > teilnehmer) {
      return interaction.reply({
        content:
          "❌ **Fehler:** Du kannst nicht mehr Gruppen haben als Teilnehmer!\n" +
          `Du hast ${teilnehmer} Teilnehmer und ${gruppen} Gruppen angegeben.`,
        ephemeral: true, // Nur der User sieht die Fehlermeldung
      });
    }

    // Validierung: Mindestens 1 Teilnehmer pro Gruppe
    if (teilnehmer < gruppen * 1) {
      return interaction.reply({
        content: "❌ **Fehler:** Jede Gruppe braucht mindestens 1 Teilnehmer!",
        ephemeral: true,
      });
    }

    // Gruppen erstellen
    const ergebnis = gruppenErstellen(teilnehmer, gruppen);

    // Embed erstellen und senden
    const embed = auslosungEmbed(ergebnis, teilnehmer, gruppen);

    await interaction.reply({ embeds: [embed] });
  },
};