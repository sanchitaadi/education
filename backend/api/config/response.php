<?php
declare(strict_types=1);

final class Response
{
    public static function json(array $payload, int $status = 200): never
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        header('X-Content-Type-Options: nosniff');
        echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        exit;
    }

    public static function error(string $message, int $status = 400, array $extra = []): never
    {
        self::json(array_merge(['success' => false, 'message' => $message], $extra), $status);
    }

    public static function getJsonBody(): array
    {
        $raw = file_get_contents('php://input');
        if ($raw === false || trim($raw) === '') {
            return [];
        }
        $decoded = json_decode($raw, true);
        if (!is_array($decoded)) {
            self::error('Invalid JSON payload.', 400);
        }
        return $decoded;
    }

    public static function sanitize(?string $value, int $maxLen = 500): string
    {
        if ($value === null) {
            return '';
        }
        $clean = trim(strip_tags($value));
        if (function_exists('mb_substr')) {
            return mb_substr($clean, 0, $maxLen, 'UTF-8');
        }
        return substr($clean, 0, $maxLen);
    }

    public static function cleanHeader(string $value): string
    {
        return trim(str_replace(["\r", "\n", "\0"], '', $value));
    }

    /**
     * Sends plain-text UTF-8 notification email to the client inbox via cPanel MTA.
     * Safely skips when ADMIN_NOTIFY_EMAIL is still a client placeholder.
     */
    public static function dispatchMail(string $subject, string $body, ?string $replyTo = null): bool
    {
        $to = trim((string) Env::get('ADMIN_NOTIFY_EMAIL', ''));
        if ($to === '' || str_contains($to, '[CONFIRM') || !filter_var($to, FILTER_VALIDATE_EMAIL)) {
            return false;
        }

        $fromAddr = self::cleanHeader((string) Env::get('MAIL_FROM_ADDRESS', 'no-reply@visioneducationalconsultancy.org'));
        $fromName = self::cleanHeader((string) Env::get('MAIL_FROM_NAME', 'Vision Educational Consultancy'));
        $safeSubject = self::cleanHeader($subject);

        $headers = [
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'From: ' . $fromName . ' <' . $fromAddr . '>',
            'X-Mailer: VisionConsultancy-PHP/' . PHP_VERSION,
        ];

        if ($replyTo !== null && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) {
            $headers[] = 'Reply-To: ' . self::cleanHeader($replyTo);
        }

        try {
            return @mail($to, $safeSubject, $body, implode("\r\n", $headers));
        } catch (Throwable) {
            return false;
        }
    }
}
