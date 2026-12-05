# Auf Infomaniak stellen (hinter Login)

GitHub baut das fertige Paket (Branch `geprueft`), der Server holt es nur ab. Auf dem Server wird nie gebaut.
Die Seite ist gesperrt, bis in der `.env` `SITE_LOCKED="0"` steht. Passwörter und Tokens gibst du immer selbst ein.

## 1. GitHub
1. https://github.com/new : Name `webagentur`, **Private**, nichts ankreuzen.
2. Im Projektordner:

   ```powershell
   git push -u origin main
   ```

3. Unter **Actions** warten, bis «Paket» grün ist. Danach gibt es den Branch `geprueft`.
4. Token für den Server: Settings → Developer settings → Fine-grained tokens. Nur Repository `webagentur`, nur **Contents: Read-only**.

## 2. Infomaniak Manager
Web Hosting → Seite hinzufügen → **Node.js** → **Benutzerdefiniert**, mit eigener Domain oder Subdomain.

| Feld | Wert |
|---|---|
| Quelle | Git: `https://github.com/migggidiggi/webagentur.git` (Benutzer und Token) |
| Node.js-Version | 24 |
| Ausführungsordner | `./` |
| Build-Befehl | `echo ok` |
| Startbefehl | `npm start` |
| Port | `3000` |

## 3. SSH-Konsole
`DOMAIN` ersetzen:

```bash
cd /srv/customer/sites/DOMAIN
```

```bash
git fetch origin +refs/heads/geprueft:refs/remotes/origin/geprueft && git checkout -f --detach origin/geprueft
```

```bash
nano .env
```

Inhalt (Passwort selbst wählen, mindestens 12 Zeichen):

```
SITE_USER=studio
SITE_PASSWORD=
```

Danach die Seite im Manager neu starten und HTTPS erzwingen. Der Browser fragt nun nach Benutzer und Passwort.

**Updates:** `git push`, warten bis «Paket» grün ist, Befehl `git fetch … && git checkout …` wiederholen, neu starten.

Für den E-Mail-Versand kommen die `SMTP_…`- und `MAIL_…`-Zeilen aus `.env.example` in dieselbe `.env`.
