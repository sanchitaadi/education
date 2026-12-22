<?php
declare(strict_types=1);

/**
 * Multi-layer server-side anti-spam guard:
 * 1. Honeypot field check (company_website must be empty)
 * 2. Human fill-time check (form_started_at elapsed >= 1.2s)
 * 3. Sliding-window per-IP rate limiting backed by MySQL rate_limits table
 */
final class SpamGuard
{
    public static function verifySubmission(PDO $pdo, array $body, string $bucket, int $maxPerWindow = 6, int $windowSeconds = 900): void
    {
        // 1. Honeypot
        $honeypot = trim((string) ($body['company_website'] ?? ''));
        if ($honeypot !== '') {
            Response::error('Submission rejected by spam filter.', 422);
        }

        // 2. Minimum form fill duration (client ms timestamp)
        $startedAtMs = isset($body['form_started_at']) ? (int) $body['form_started_at'] : 0;
        if ($startedAtMs > 0) {
            $nowMs = (int) round(microtime(true) * 1000);
            $elapsed = $nowMs - $startedAtMs;
            // Reject instant bot submissions (<1200ms); tolerate minor client clock skew safely
            if ($elapsed >= 0 && $elapsed < 1200) {
                Response::error('Please review your details briefly before submitting.', 422);
            }
        }

        // 3. IP sliding-window rate limit
        self::enforceRateLimit($pdo, $bucket, $maxPerWindow, $windowSeconds);
    }

    public static function enforceRateLimit(PDO $pdo, string $bucket, int $maxPerWindow = 10, int $windowSeconds = 900): void
    {
        $ip = self::clientIp();
        $salt = (string) Env::get('JWT_SECRET', 'vision_default_salt');
        $ipHash = hash('sha256', $ip . '|' . $bucket . '|' . $salt);
        $now = time();
        $cutoff = $now - $windowSeconds;

        try {
            $del = $pdo->prepare('DELETE FROM rate_limits WHERE created_epoch < :cutoff');
            $del->execute([':cutoff' => $cutoff]);

            $cntStmt = $pdo->prepare(
                'SELECT COUNT(*) AS cnt FROM rate_limits WHERE ip_hash = :h AND bucket = :b AND created_epoch >= :cutoff'
            );
            $cntStmt->execute([':h' => $ipHash, ':b' => $bucket, ':cutoff' => $cutoff]);
            $count = (int) ($cntStmt->fetch()['cnt'] ?? 0);

            if ($count >= $maxPerWindow) {
                Response::error('Too many requests from this network. Please wait a few minutes or call our Delhi office directly.', 429);
            }

            $ins = $pdo->prepare(
                'INSERT INTO rate_limits (ip_hash, bucket, created_epoch) VALUES (:h, :b, :ts)'
            );
            $ins->execute([':h' => $ipHash, ':b' => $bucket, ':ts' => $now]);
        } catch (PDOException) {
            // Do not crash public forms if rate_limits table was skipped manually
        }
    }

    public static function clientIp(): string
    {
        if (!empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
            return trim((string) $_SERVER['HTTP_CF_CONNECTING_IP']);
        }
        if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
            $parts = explode(',', (string) $_SERVER['HTTP_X_FORWARDED_FOR']);
            return trim($parts[0]);
        }
        return (string) ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
    }
}
