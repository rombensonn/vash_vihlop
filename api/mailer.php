<?php

declare(strict_types=1);

function build_lead_message(array $lead): string
{
    $utm = trim(implode(' / ', array_filter([
        $lead['utm_source'] ?? '',
        $lead['utm_medium'] ?? '',
        $lead['utm_campaign'] ?? '',
        $lead['utm_content'] ?? '',
        $lead['utm_term'] ?? '',
    ])));

    return implode("\n", [
        'Новая заявка с сайта «Ваш Выхлоп»',
        '',
        'Тип заявки: ' . ($lead['lead_type'] ?? ''),
        'Имя: ' . ($lead['name'] ?? ''),
        'Телефон: ' . ($lead['phone'] ?? ''),
        'Авто: ' . trim(($lead['car_model'] ?? '') . ' ' . ($lead['car_year'] ?? '')),
        'Услуга: ' . ($lead['service'] ?? ''),
        'Проблема: ' . ($lead['problem'] ?? ''),
        'Удобное время: ' . ($lead['preferred_time'] ?? ''),
        'Способ связи: ' . ($lead['contact_method'] ?? ''),
        'Страница: ' . ($lead['page_url'] ?? ''),
        'Referrer: ' . ($lead['referrer'] ?? ''),
        'UTM: ' . ($utm !== '' ? $utm : 'нет'),
        'Дата: ' . ($lead['created_at'] ?? ''),
    ]);
}

function send_lead_email(array $lead): bool
{
    if (!defined('ADMIN_EMAIL') || ADMIN_EMAIL === '' || ADMIN_EMAIL === 'admin@example.com') {
        return true;
    }

    $subject = '=?UTF-8?B?' . base64_encode('Новая заявка с сайта «Ваш Выхлоп»') . '?=';
    $message = build_lead_message($lead);
    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'From: ' . (defined('SITE_NAME') ? SITE_NAME : 'Website') . ' <no-reply@' . ($_SERVER['HTTP_HOST'] ?? 'localhost') . '>',
        'Reply-To: ' . ADMIN_EMAIL,
    ];

    return mail(ADMIN_EMAIL, $subject, $message, implode("\r\n", $headers));
}
