#!/bin/sh
# Prüft das fertige Paket in einem echten Apache mit PHP (läuft auf GitHub).
set -eu
docker run -d --name web -p 8000:80 -p 8443:443 -v "$PWD/out:/var/www/html" php:8.3-apache sh -c   'openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj /CN=localhost -keyout /etc/ssl/private/ssl-cert-snakeoil.key -out /etc/ssl/certs/ssl-cert-snakeoil.pem && a2enmod ssl && a2ensite default-ssl && exec apache2-foreground' >/dev/null
s=https://localhost:8443
for i in $(seq 1 30); do curl -sk -o /dev/null $s && break; sleep 1; done
is() { got=$(curl -sk -o /dev/null -w '%{http_code}' "$@"); [ "$got" = "$want" ] || { echo "erwartet $want, bekam $got: $*"; exit 1; }; }
pw=pruef-passwort-123
want=403; is localhost:8000/
docker exec -i -w /var/www/html web sh einrichten.sh <<END
$pw
END
# ohne HTTPS: nie eine Passwortabfrage, auch nicht mit richtigem Passwort
want=403; is localhost:8000/; is -u "studio:$pw" localhost:8000/
if curl -s -D - -o /dev/null localhost:8000/ | grep -qi www-authenticate; then echo "Passwortabfrage ohne HTTPS"; exit 1; fi
want=401; is $s/; is -u studio:falsch $s/; is -X POST $s/api/anfrage.php; is $s/f/640/bau-1.webp
want=200; for p in / /demo/bau/ /impressum/ /f/640/bau-1.webp /opengraph-image; do is -u "studio:$pw" "$s$p"; done
want=404; is -u "studio:$pw" $s/einrichten.sh; is -u "studio:$pw" $s/.git/config
api() { is -u "studio:$pw" -H 'Content-Type: application/json' -d "$1" $s/api/anfrage.php; }
want=422; api '{"kind":"analyse","data":{"url":"x","firma":"","email":"a@b.ch\nBcc: x@y.ch"}}'
want=400; api '{"kind":"anderes"}'
want=200; api '{"website2":"bot"}'
want=403; is -u "studio:$pw" -H 'Origin: https://fremd.example' -H 'Content-Type: application/json' -d '{}' $s/api/anfrage.php
want=415; is -u "studio:$pw" -d 'a=b' $s/api/anfrage.php
ok='{"kind":"analyse","data":{"url":"www.firma.ch","firma":"A","email":"a@b.ch"}}'
want=503; for i in 1 2 3 4 5; do api "$ok"; done
want=429; api "$ok"
docker rm -f web >/dev/null
echo "Apache-Prüfung bestanden"
