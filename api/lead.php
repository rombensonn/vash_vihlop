<?php

declare(strict_types=1);

$configPath = __DIR__ . '/config.php';
if (is_file($configPath)) {
    require_once $configPath;
} else {
    require_once __DIR__ . '/config.example.php';
}

require_once __DIR__ . '/rate-limit.php';
require_once __DIR__ . '/mailer.php';
require_once __DIR__ . '/telegram.php';

function json_response(int $status, array $payload): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=UTF-8');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function handle_cors(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $allowed = defined('ALLOWED_ORIGIN') ? rtrim((string) ALLOWED_ORIGIN, '/') : '';

    if ($origin !== '') {
        if ($allowed === '' || rtrim($origin, '/') !== $allowed) {
            json_response(403, ['success' => false, 'message' => 'Недопустимый источник запроса']);
        }
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
        header('Access-Control-Allow-Methods: POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, Accept');
    }

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(204);
        exit;
    }
}

function read_input(): array
{
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';

    if (str_contains($contentType, 'application/json')) {
        $raw = file_get_contents('php://input');
        $decoded = json_decode((string) $raw, true);
        return is_array($decoded) ? $decoded : [];
    }

    return $_POST;
}

function reject_html(string $value): bool
{
    return preg_match('/<[^>]*>/', $value) === 1;
}

function clean_field(mixed $value, int $maxLength): string
{
    if (is_array($value) || is_object($value)) {
        return '';
    }

    $string = trim((string) $value);
    $string = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $string) ?? '';
    $string = preg_replace('/\s+/u', ' ', $string) ?? '';

    if (strlen($string) > $maxLength) {
        $string = substr($string, 0, $maxLength);
    }

    return $string;
}

function normalize_phone(string $phone): string
{
    $phone = trim($phone);
    $phone = preg_replace('/[^\d+]/', '', $phone) ?? '';
    if (str_starts_with($phone, '8') && strlen($phone) === 11) {
        $phone = '+7' . substr($phone, 1);
    }
    if (str_starts_with($phone, '7') && strlen($phone) === 11) {
        $phone = '+' . $phone;
    }
    return $phone;
}

function validate_phone(string $phone): bool
{
    $digits = preg_replace('/\D/', '', $phone) ?? '';
    return strlen($digits) >= 10 && strlen($digits) <= 15 && preg_match('/^\+?\d{10,15}$/', $phone) === 1;
}

function save_lead_csv(array $lead, string $storageDir): bool
{
    if (!is_dir($storageDir)) {
        mkdir($storageDir, 0750, true);
    }

    $file = $storageDir . DIRECTORY_SEPARATOR . 'leads.csv';
    $isNew = !is_file($file) || filesize($file) === 0;
    $handle = fopen($file, 'ab');

    if ($handle === false) {
        return false;
    }

    flock($handle, LOCK_EX);

    $fields = [
        'lead_type',
        'name',
        'phone',
        'car_model',
        'car_year',
        'service',
        'problem',
        'preferred_time',
        'contact_method',
        'page_url',
        'utm_source',
        'utm_medium',
        'utm_campaign',
        'utm_content',
        'utm_term',
        'referrer',
        'created_at',
        'consent_personal_data',
        'consent_privacy',
        'ip',
    ];

    if ($isNew) {
        fputcsv($handle, $fields);
    }

    fputcsv($handle, array_map(static fn ($field) => $lead[$field] ?? '', $fields));
    flock($handle, LOCK_UN);
    fclose($handle);

    return true;
}

handle_cors();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response(405, ['success' => false, 'message' => 'Метод не поддерживается']);
}

$input = read_input();

if (clean_field($input['company'] ?? $input['website'] ?? '', 80) !== '') {
    json_response(200, ['success' => true, 'message' => 'Заявка отправлена']);
}

$storageDir = __DIR__ . DIRECTORY_SEPARATOR . 'storage';
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';

if (!check_rate_limit($ip, $storageDir)) {
    json_response(429, ['success' => false, 'message' => 'Слишком много заявок. Попробуйте позже или позвоните нам.']);
}

$limits = [
    'lead_type' => 80,
    'name' => 80,
    'phone' => 40,
    'car_model' => 120,
    'car_year' => 10,
    'service' => 120,
    'problem' => 1000,
    'preferred_time' => 120,
    'contact_method' => 40,
    'page_url' => 500,
    'utm_source' => 120,
    'utm_medium' => 120,
    'utm_campaign' => 160,
    'utm_content' => 160,
    'utm_term' => 160,
    'referrer' => 500,
    'created_at' => 80,
    'consent_personal_data' => 10,
    'consent_privacy' => 10,
];

$lead = [];

foreach ($limits as $field => $limit) {
    $rawValue = $input[$field] ?? '';
    $rawString = is_scalar($rawValue) ? (string) $rawValue : '';
    if (reject_html($rawString)) {
        json_response(422, ['success' => false, 'message' => 'HTML в полях формы запрещён']);
    }
    $lead[$field] = clean_field($rawValue, $limit);
}

$lead['lead_type'] = $lead['lead_type'] !== '' ? $lead['lead_type'] : 'Заявка с сайта';
$lead['phone'] = normalize_phone($lead['phone']);
$lead['created_at'] = date('c');
$lead['ip'] = $ip;

if ($lead['phone'] === '') {
    json_response(422, ['success' => false, 'message' => 'Укажите телефон']);
}

if (!validate_phone($lead['phone'])) {
    json_response(422, ['success' => false, 'message' => 'Проверьте формат телефона']);
}

$truthyConsentValues = ['1', 'true', 'yes', 'on'];
if (!in_array(strtolower($lead['consent_personal_data']), $truthyConsentValues, true) || !in_array(strtolower($lead['consent_privacy']), $truthyConsentValues, true)) {
    json_response(422, ['success' => false, 'message' => 'Подтвердите согласие на обработку персональных данных']);
}

if (!save_lead_csv($lead, $storageDir)) {
    json_response(500, ['success' => false, 'message' => 'Не удалось сохранить заявку']);
}

$message = build_lead_message($lead);
send_lead_email($lead);
send_telegram_lead($message);

json_response(200, ['success' => true, 'message' => 'Заявка отправлена']);
