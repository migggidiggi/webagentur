#!/bin/sh
# Prüft das fertige Paket in einem echten Apache mit PHP (läuft auf GitHub).
set -eu
docker run -d --name web -p 8000:80 -v "$PWD/out:/var/www/html" php:8.3-apache >/dev/null
for i in $(seq 1 30); do curl -s -o /dev/null localhost:8000 && break; sleep 1; done
is() { got=$(curl -s -o /dev/null -w '%{http_code}' "$@"); [ "$got" = "$want" ] || { echo "erwartet $want, bekam $got: $*"; exit 1; }; }
pw=pruef-passwort-123
want=403; is localhost:8000/
docker exec -i -w /var/www/html web sh einrichten.sh <<END
$pw
END
want=401; is localhost:8000/; is -u studio:falsch localhost:8000/; is -X POST localhost:8000/api/anfrage.php; is localhost:8000/f/640/bau-1.webp
want=200; for p in / /demo/bau/ /impressum/ /f/640/bau-1.webp /opengraph-image; do is -u "studio:$pw" "localhost:8000$p"; done
want=404; is -u "studio:$pw" localhost:8000/einrichten.sh; is -u "studio:$pw" localhost:8000/.git/config
api() { is -u "studio:$pw" -H 'Content-Type: application/json' -d "$1" localhost:8000/api/anfrage.php; }
want=422; api '{"kind":"analyse","data":{"url":"x","firma":"","email":"a@b.ch\nBcc: x@y.ch"}}'
want=400; api '{"kind":"anderes"}'
want=200; api '{"website2":"bot"}'
want=403; is -u "studio:$pw" -H 'Origin: https://fremd.example' -H 'Content-Type: application/json' -d '{}' localhost:8000/api/anfrage.php
want=415; is -u "studio:$pw" -d 'a=b' localhost:8000/api/anfrage.php
ok='{"kind":"analyse","data":{"url":"www.firma.ch","firma":"A","email":"a@b.ch"}}'
want=503; for i in 1 2 3 4 5; do api "$ok"; done
want=429; api "$ok"
docker rm -f web >/dev/null
echo "Apache-Prüfung bestanden"
