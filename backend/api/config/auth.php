<?php
declare(strict_types=1);

/**
 * Pure PHP HS256 JWT authentication helper (zero Composer packages).
 */
final class Auth
{
    private static function b64UrlEncode(string $data): string
    {
        return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
    }

    private static function b64UrlDecode(string $data): string
    {
        $pad = strlen($data) % 4;
        if ($pad > 0) {
            $data .= str_repeat('=', 4 - $pad);
        }
        $decoded = base64_decode(strtr($data, '-_', '+/'), true);
        return $decoded === false ? '' : $decoded;
    }

    private static function secret(): string
    {
        $secret = (string) Env::get('JWT_SECRET', '');
        if (strlen($secret) < 24 || str_starts_with($secret, 'replace_with_')) {
            Response::error('Server JWT secret is not configured. Run cpanel_setup.php.', 500);
        }
        return $secret;
    }

    public static function issueToken(array $admin): string
    {
        $ttl = max(900, (int) Env::get('JWT_TTL_SECONDS', '43200'));
        $now = time();

        $header = self::b64UrlEncode((string) json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
        $payload = self::b64UrlEncode((string) json_encode([
            'sub' => (int) $admin['id'],
            'email' => (string) $admin['email'],
            'name' => (string) ($admin['full_name'] ?? 'Admin'),
            'role' => 'admin',
            'iat' => $now,
            'exp' => $now + $ttl,
        ]));

        $signature = hash_hmac('sha256', $header . '.' . $payload, self::secret(), true);
        return $header . '.' . $payload . '.' . self::b64UrlEncode($signature);
    }

    public static function extractBearerToken(): ?string
    {
        $header = $_SERVER['HTTP_AUTHORIZATION']
            ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
            ?? '';

        if ($header === '' && function_exists('getallheaders')) {
            $headers = getallheaders();
            if (is_array($headers)) {
                foreach ($headers as $k => $v) {
                    if (strtolower((string) $k) === 'authorization') {
                        $header = (string) $v;
                        break;
                    }
                }
            }
        }

        if (preg_match('/^Bearer\s+(.+)$/i', trim($header), $m)) {
            return trim($m[1]);
        }
        return null;
    }

    public static function verifyToken(string $jwt): ?array
    {
        $parts = explode('.', $jwt);
        if (count($parts) !== 3) {
            return null;
        }
        [$headerB64, $payloadB64, $sigB64] = $parts;

        $expectedSig = self::b64UrlEncode(
            hash_hmac('sha256', $headerB64 . '.' . $payloadB64, self::secret(), true)
        );
        if (!hash_equals($expectedSig, $sigB64)) {
            return null;
        }

        $payload = json_decode(self::b64UrlDecode($payloadB64), true);
        if (!is_array($payload)) {
            return null;
        }
        if (($payload['exp'] ?? 0) < time()) {
            return null;
        }
        return $payload;
    }

    public static function requireAdmin(): array
    {
        $token = self::extractBearerToken();
        if ($token === null) {
            Response::error('Authentication required.', 401);
        }
        $claims = self::verifyToken($token);
        if ($claims === null || ($claims['role'] ?? '') !== 'admin') {
            Response::error('Session expired or invalid token. Please sign in again.', 401);
        }
        return $claims;
    }
}
