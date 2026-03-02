# 🏆 Turnier-Bot

Discord Bot für Turnier-Gruppenauslosungen (auf Wunsch vom edlen Leader Kraxy). 
Teilt Teilnehmer zufällig in Gruppen auf – wie bei einer WM-Auslosung.

## Setup

### 1. Discord Bot erstellen
1. Gehe zu https://discord.com/developers/applications
2. Klick "New Application" → Name eingeben
3. Links auf "Bot" → "Reset Token" → Token kopieren
4. Links auf "OAuth2" → "URL Generator"
   - Scopes: `bot`, `applications.commands`
   - Bot Permissions: `Send Messages`, `Embed Links`, `Use Slash Commands`
5. Generierte URL öffnen → Bot auf deinen Server einladen

### 2. Projekt installieren
```bash
npm install
```

### 3. .env ausfüllen
Kopiere `.env.example` und fülle die Werte aus:
- `BOT_TOKEN` = Dein Bot Token (aus Schritt 1.3)
- `CLIENT_ID` = Application ID (auf der "General Information" Seite)
- `GUILD_ID` = Rechtsklick auf deinen Server → "Server-ID kopieren" 
  (Entwicklermodus muss an sein: Einstellungen → Erweitert → Entwicklermodus)

### 4. Commands registrieren (einmalig)
```bash
npm run deploy
```

### 5. Bot starten
```bash
npm start
```

## Befehle

| Command | Beschreibung | Beispiel |
|---------|-------------|---------|
| `/auslosung` | Teilnehmer in Gruppen aufteilen | `/auslosung teilnehmer:32 gruppen:4` |
| `/korunde` | KO-Runden Paarungen auslosen | `/korunde teilnehmer:16` |

## Beispiele

- 32 Teilnehmer, 4 Gruppen → 4x 8er-Gruppen
- 24 Teilnehmer, 6 Gruppen → 6x 4er-Gruppen  
- 10 Teilnehmer, 3 Gruppen → 4-3-3 (ungleich, mit Hinweis)
- 16 Teilnehmer KO-Runde → 8 Matches