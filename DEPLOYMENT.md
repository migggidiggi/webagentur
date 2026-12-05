# Auf Infomaniak stellen (normale Website, Apache/PHP, hinter Login)

GitHub baut die fertigen Dateien (Branch `geprueft`) und prüft sie in einem Apache. Der Server holt sie nur ab.
Frisch geholte Dateien sind gesperrt, bis `sh einrichten.sh` den Login eingerichtet hat.
Token und Passwort gibst du immer selbst ein.

## 1. Token auf GitHub
https://github.com/settings/personal-access-tokens/new : nur Repository `webagentur`, nur **Contents: Read-only**.

## 2. Website im Infomaniak Manager
Web Hosting → Seite hinzufügen → **normale Website (Apache/PHP)** mit Domain oder Subdomain.
HTTPS-Zertifikat aktivieren. `einrichten.sh` fragt das Passwort nur über HTTPS ab; über http:// wird nur auf https:// gewechselt.

## 3. SSH-Konsole des Hostings
Mit `ls -a` zuerst nachsehen: In diesem Ordner darf nichts liegen, das du behalten willst.

```bash
cd ~/sites/studio.steeringlabs.ch && ls -a
```

```bash
git init && git remote add origin https://migggidiggi@github.com/migggidiggi/webagentur.git
```

Beim nächsten Befehl als Passwort das Token einfügen:

```bash
git fetch --depth 1 origin geprueft && git checkout -f FETCH_HEAD && sh einrichten.sh
```

Danach fragt der Browser nach Benutzer `studio` und deinem Passwort.

**Updates:** nach `git push` warten, bis unter Actions «Paket» grün ist, dann den letzten Befehl wiederholen.
Das Passwort bleibt; ändern mit `sh einrichten.sh neu`.

## 4. E-Mail-Versand der Formulare

```bash
cp api/mail.config.beispiel.php api/mail.config.php && nano api/mail.config.php
```

`an` = dein Postfach, `von` = eine Adresse deiner Domain. Ohne diese Datei meldet das Formular ehrlich, dass nichts gesendet wurde.
Falls nichts ankommt: im Manager prüfen, ob die PHP-Funktion `mail()` für die Website erlaubt ist.
