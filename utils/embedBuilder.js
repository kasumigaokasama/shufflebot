const { EmbedBuilder } = require("discord.js");

// Gruppenname: 0 → A, 1 → B, 2 → C, ...
function gruppenName(index) {
  return String.fromCharCode(65 + index); // 65 = 'A'
}

// Emoji für Gruppen
const gruppenEmojis = [
  "🔴", "🔵", "🟢", "🟡", "🟣", "🟠", "⚪", "🟤",
  "❤️", "💙", "💚", "💛", "💜", "🧡", "🤍", "🤎",
  "🅰️", "🅱️", "©️", "🆔", "🅿️", "Ⓜ️", "🆚", "🆗",
];

/**
 * Erstellt ein Embed für die Gruppenauslosung
 */
function auslosungEmbed(gruppen, teilnehmerAnzahl, gruppenAnzahl) {
  const proGruppe = Math.floor(teilnehmerAnzahl / gruppenAnzahl);
  const rest = teilnehmerAnzahl % gruppenAnzahl;

  const embed = new EmbedBuilder()
    .setTitle("🏆 TURNIER-AUSLOSUNG")
    .setDescription(
      `**${teilnehmerAnzahl} Teilnehmer** wurden zufällig in **${gruppenAnzahl} Gruppen** aufgeteilt.` +
        (rest > 0
          ? `\n⚠️ Ungleiche Verteilung: ${rest} Gruppe(n) haben ${proGruppe + 1} Teilnehmer, der Rest hat ${proGruppe}.`
          : `\n✅ Gleichmäßig: ${proGruppe} Teilnehmer pro Gruppe.`)
    )
    .setColor(0x5865f2) // Discord Blurple
    .setTimestamp()
    .setFooter({ text: "Turnier-Bot • Viel Glück!" });

  // Jede Gruppe als Field hinzufügen
  gruppen.forEach((gruppe, index) => {
    const emoji = gruppenEmojis[index % gruppenEmojis.length];
    embed.addFields({
      name: `${emoji} Gruppe ${gruppenName(index)} (${gruppe.length} Teilnehmer)`,
      value:
        "```\n" +
        gruppe.map((num) => `#${String(num).padStart(2, "0")}`).join("  ") +
        "\n```",
      inline: false,
    });
  });

  return embed;
}

/**
 * Erstellt ein Embed für die KO-Runde
 */
function koRundeEmbed(paarungen, teilnehmerAnzahl) {
  // Runden-Name bestimmen
  let rundenName;
  switch (teilnehmerAnzahl) {
    case 2:
      rundenName = "🏆 FINALE";
      break;
    case 4:
      rundenName = "⚔️ HALBFINALE";
      break;
    case 8:
      rundenName = "⚔️ VIERTELFINALE";
      break;
    case 16:
      rundenName = "⚔️ ACHTELFINALE";
      break;
    default:
      rundenName = `⚔️ KO-RUNDE (${teilnehmerAnzahl} Teilnehmer)`;
  }

  const embed = new EmbedBuilder()
    .setTitle(rundenName)
    .setDescription(
      `**${teilnehmerAnzahl} Teilnehmer** wurden zufällig in **${paarungen.length} Matches** gepaart.`
    )
    .setColor(0xed4245) // Rot
    .setTimestamp()
    .setFooter({ text: "Turnier-Bot • Viel Glück!" });

  // Matches als Fields
  paarungen.forEach((paar, index) => {
    embed.addFields({
      name: `Match ${index + 1}`,
      value: `\`\`\`\n#${String(paar[0]).padStart(2, "0")}  🆚  #${String(paar[1]).padStart(2, "0")}\n\`\`\``,
      inline: true,
    });
  });

  return embed;
}

module.exports = { auslosungEmbed, koRundeEmbed };