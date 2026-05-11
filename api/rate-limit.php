<?php

declare(strict_types=1);

function check_rate_limit(string $ip, string $storageDir, int $limit = 5, int $windowSeconds = 900): bool
{
    if (!is_dir($storageDir)) {
        mkdir($storageDir, 0750, true);
    }

    $file = $storageDir . DIRECTORY_SEPARATOR . 'rate-limit.json';
    $lockFile = $storageDir . DIRECTORY_SEPARATOR . 'rate-limit.lock';
    $lock = fopen($lockFile, 'c');

    if ($lock === false) {
        return false;
    }

    flock($lock, LOCK_EX);

    $now = time();
    $data = [];

    if (is_file($file)) {
        $decoded = json_decode((string) file_get_contents($file), true);
        if (is_array($decoded)) {
            $data = $decoded;
        }
    }

    $hash = hash('sha256', $ip);
    $entries = array_values(array_filter($data[$hash] ?? [], static fn ($timestamp) => is_int($timestamp) && $timestamp > $now - $windowSeconds));

    if (count($entries) >= $limit) {
        $data[$hash] = $entries;
        file_put_contents($file, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX);
        flock($lock, LOCK_UN);
        fclose($lock);
        return false;
    }

    $entries[] = $now;
    $data[$hash] = $entries;

    foreach ($data as $key => $timestamps) {
        $data[$key] = array_values(array_filter($timestamps, static fn ($timestamp) => is_int($timestamp) && $timestamp > $now - $windowSeconds));
        if ($data[$key] === []) {
            unset($data[$key]);
        }
    }

    file_put_contents($file, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX);
    flock($lock, LOCK_UN);
    fclose($lock);

    return true;
}
