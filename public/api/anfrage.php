<?php
// Nimmt die beiden Formulare an und verschickt sie mit der Mail-Funktion des Hostings.
// Die Prüfregeln entsprechen src/lib/validate.ts.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function antwort(int $status, array $data): void { http_response_code($status); echo json_encode($data); exit; }

$kinds = [
  'analyse' => ['Website-Analyse', ['url', 'firma', 'email'], ['url', 'firma', 'email', 'telefon']],
  'projekt' => ['Projektanfrage', ['bedarf', 'branche', 'budget', 'name', 'email', 'beschreibung'],
    ['bedarf', 'branche', 'funktionen', 'budget', 'name', 'firma', 'email', 'telefon', 'beschreibung']],
];
$labels = ['url' => 'Website', 'firma' => 'Firma', 'email' => 'E-Mail', 'telefon' => 'Telefon', 'bedarf' => 'Bedarf', 'branche' => 'Branche', 'funktionen' => 'Funktionen', 'budget' => 'Budget', 'name' => 'Name', 'beschreibung' => 'Beschreibung'];

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') antwort(405, ['error' => 'method']);
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
  $o = parse_url($origin);
  $host = ($o['host'] ?? '') . (isset($o['port']) ? ':' . $o['port'] : '');
  if (strcasecmp($host, $_SERVER['HTTP_HOST'] ?? '') !== 0) antwort(403, ['error' => 'origin']);
}
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') === false) antwort(415, ['error' => 'type']);
$raw = (string) file_get_contents('php://input', false, null, 0, 10001);
if (strlen($raw) > 10000) antwort(413, ['error' => 'size']);
$body = json_decode($raw, true);
if (!is_array($body)) antwort(400, ['error' => 'json']);
if (!empty($body['website2'])) antwort(200, ['ok' => true]); // Honigtopf: nur Bots füllen ihn aus
$kind = $body['kind'] ?? '';
if (!is_string($kind) || !isset($kinds[$kind])) antwort(400, ['error' => 'kind']);
[$title, $required, $fields] = $kinds[$kind];

$src = is_array($body['data'] ?? null) ? $body['data'] : [];
$data = [];
$errors = [];
foreach ($fields as $f) {
  $v = is_string($src[$f] ?? null) ? trim($src[$f]) : '';
  $data[$f] = $v;
  if (mb_strlen($v) > ($f === 'beschreibung' ? 3000 : 300)) $errors[$f] = 'Bitte kürzer fassen.';
  elseif ($v === '') { if (in_array($f, $required, true)) $errors[$f] = 'Dieses Feld fehlt noch.'; }
  elseif ($f === 'email' && !preg_match('/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/uD', $v)) $errors[$f] = 'Bitte eine gültige E-Mail-Adresse angeben.';
  elseif ($f === 'url') {
    $h = parse_url(preg_match('#^https?://#i', $v) ? $v : "https://$v", PHP_URL_HOST);
    if (!$h || strpos($h, '.') === false || preg_match('/\s/u', $v)) $errors[$f] = 'Bitte eine gültige Adresse angeben, z. B. www.firma.ch.';
  } elseif ($f === 'telefon' && !preg_match('#^[+\d\s()/.-]{6,25}$#D', $v)) $errors[$f] = 'Bitte eine gültige Telefonnummer angeben.';
}
if ($errors) antwort(422, ['error' => 'invalid', 'errors' => $errors]);

// Höchstens 5 Anfragen je Adresse in 10 Minuten.
$handle = fopen(sys_get_temp_dir() . '/anfrage-' . hash('sha256', __DIR__ . ($_SERVER['REMOTE_ADDR'] ?? '')), 'c+');
if ($handle && flock($handle, LOCK_EX)) {
  $times = array_values(array_filter(json_decode((string) stream_get_contents($handle), true) ?: [], fn($t) => time() - $t < 600));
  $times[] = time();
  ftruncate($handle, 0); rewind($handle); fwrite($handle, json_encode(array_slice($times, -6))); fclose($handle);
  if (count($times) > 5) antwort(429, ['error' => 'rate']);
}

$file = __DIR__ . '/mail.config.php';
$config = is_file($file) ? require $file : null;
if (empty($config['an']) || empty($config['von'])) antwort(503, ['error' => 'unconfigured']);
$lines = [];
foreach ($data as $f => $v) if ($v !== '') $lines[] = $labels[$f] . ': ' . $v;
$sent = mail($config['an'], '=?UTF-8?B?' . base64_encode("$title über die Website") . '?=', implode("\n", $lines),
  ['From' => $config['von'], 'Reply-To' => $data['email'], 'MIME-Version' => '1.0', 'Content-Type' => 'text/plain; charset=utf-8']);
if (!$sent) antwort(502, ['error' => 'send']);
antwort(200, ['ok' => true]);
