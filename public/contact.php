<?php
/**
 * DoTime contact form handler.
 * Reads the inbox address from config.json (the same file the site uses).
 * Namecheap: this file sits next to index.html in public_html.
 */
declare(strict_types=1);

ini_set('display_errors', '0');

const MIN_SECONDS = 3;
const MAX_AGE_SECONDS = 86400;
const CLOCK_SKEW_SECONDS = 900;

function redirect_to(string $path): void
{
    header('Location: ' . $path, true, 303);
    exit;
}

function fail(): void
{
    redirect_to('/contact/problem/');
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    redirect_to('/contact/');
}

$configPath = __DIR__ . '/config.json';
$raw = is_readable($configPath) ? file_get_contents($configPath) : false;
$config = is_string($raw) ? json_decode($raw, true) : null;
$inbox = is_array($config) ? trim((string) ($config['email'] ?? '')) : '';

if ($inbox === '' || !filter_var($inbox, FILTER_VALIDATE_EMAIL)) {
    http_response_code(500);
    header('Content-Type: text/plain; charset=UTF-8');
    echo "The contact form is not configured. Please call the phone number on the contact page.\n";
    exit;
}

$honeypot = trim((string) ($_POST['company_website'] ?? ''));
if ($honeypot !== '') {
    redirect_to('/contact/thanks/');
}

$started = filter_var($_POST['started_at'] ?? null, FILTER_VALIDATE_INT);
$now = time();
if ($started === false) {
    fail();
}
$elapsed = $now - (int) $started;
if ($elapsed > MAX_AGE_SECONDS || $elapsed < -CLOCK_SKEW_SECONDS) {
    fail();
}
if ($elapsed >= 0 && $elapsed < MIN_SECONDS) {
    fail();
}

function line(string $value, int $max): ?string
{
    $value = str_replace(["\r", "\n", "\0"], '', trim($value));
    if ($value === '' || strlen($value) > $max) {
        return null;
    }
    return $value;
}

$name = line((string) ($_POST['name'] ?? ''), 120);
$email = line((string) ($_POST['email'] ?? ''), 200);
$phoneRaw = str_replace(["\r", "\n", "\0"], '', trim((string) ($_POST['phone'] ?? '')));
$properties = line((string) ($_POST['properties'] ?? ''), 6);
$message = str_replace("\0", '', trim((string) ($_POST['message'] ?? '')));

if ($name === null || $email === null || $properties === null) {
    fail();
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\\r\\n,;]/', $email)) {
    fail();
}
if ($phoneRaw !== '' && ($phoneRaw !== line($phoneRaw, 30) || !preg_match('/^[0-9+().\\-\\s]{7,30}$/', $phoneRaw))) {
    fail();
}
if (!preg_match('/^[1-9]\\d{0,5}$/', $properties)) {
    fail();
}
if ($message === '' || strlen($message) > 4000) {
    fail();
}

$body = "New inquiry from the DoTime website\n\n"
    . "Name: {$name}\n"
    . "Email: {$email}\n"
    . "Phone: " . ($phoneRaw !== '' ? $phoneRaw : '(not given)') . "\n"
    . "Number of properties: {$properties}\n\n"
    . "Message:\n{$message}\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: DoTime Website <' . $inbox . '>',
    'Reply-To: ' . $email,
];

$sent = mail(
    $inbox,
    'New inquiry from the DoTime website',
    $body,
    implode("\r\n", $headers),
    '-f ' . $inbox
);

if (!$sent) {
    fail();
}

redirect_to('/contact/thanks/');
