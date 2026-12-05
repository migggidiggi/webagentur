#!/bin/sh
# Schützt die Website mit Benutzer "studio" und Passwort. Nach jedem Update erneut ausführen.
# Neues Passwort: sh einrichten.sh neu
set -eu
cd "$(dirname "$0")"
dir=$(pwd)
if [ ! -s .htpasswd ] || [ "${1:-}" = neu ]; then
  printf 'Neues Passwort (mindestens 12 Zeichen): '
  if [ -t 0 ]; then stty -echo; fi
  IFS= read -r pw
  if [ -t 0 ]; then stty echo; fi
  echo
  if [ "${#pw}" -lt 12 ]; then echo "Zu kurz. Die Website bleibt, wie sie ist."; exit 1; fi
  hash=$(printf '%s\n' "$pw" | openssl passwd -apr1 -stdin)
  printf 'studio:%s\n' "$hash" > .htpasswd
fi
chmod 644 .htpasswd
cat > .htaccess <<END
AuthType Basic
AuthName "Studio"
AuthUserFile "$dir/.htpasswd"
# Passwort nur verschlüsselt abfragen; ohne HTTPS gibt es nichts als den Wechsel dorthin.
<If "%{HTTPS} == 'on'">
  Require valid-user
</If>
<Else>
  Require all denied
  ErrorDocument 403 "<script>location.protocol='https:'</script>Bitte die Adresse mit https:// aufrufen."
</Else>
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
RedirectMatch 404 /\.git
RedirectMatch 404 \.sh\$
<Files "opengraph-image">
  ForceType image/png
</Files>
<IfModule mod_headers.c>
  Header set X-Robots-Tag "noindex"
</IfModule>
END
echo "Fertig: Die Website verlangt jetzt Benutzer \"studio\" und dein Passwort."
