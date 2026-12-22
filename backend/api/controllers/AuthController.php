<?php
declare(strict_types=1);

final class AuthController
{
    public static function login(): never
    {
        $pdo = Database::pdo();
        SpamGuard::enforceRateLimit($pdo, 'admin_login', 12, 900);

        $body = Response::getJsonBody();
        $email = strtolower(trim((string) ($body['email'] ?? '')));
        $password = (string) ($body['password'] ?? '');

        if ($email === '' || $password === '') {
            Response::error('Email and password are required.', 422);
        }

        $stmt = $pdo->prepare(
            'SELECT id, full_name, email, password_hash, is_active FROM admin_users WHERE LOWER(email) = :email LIMIT 1'
        );
        $stmt->execute([':email' => $email]);
        $admin = $stmt->fetch();

        if (!$admin || empty($admin['is_active']) || !password_verify($password, (string) $admin['password_hash'])) {
            Response::error('Invalid admin email or password.', 401);
        }

        $pdo->prepare('UPDATE admin_users SET last_login_at = NOW() WHERE id = :id')
            ->execute([':id' => (int) $admin['id']]);

        $token = Auth::issueToken($admin);

        Response::json([
            'success' => true,
            'token' => $token,
            'admin' => [
                'id' => (int) $admin['id'],
                'full_name' => (string) $admin['full_name'],
                'email' => (string) $admin['email'],
            ],
        ]);
    }

    public static function me(): never
    {
        $claims = Auth::requireAdmin();
        Response::json([
            'success' => true,
            'admin' => [
                'id' => (int) ($claims['sub'] ?? 0),
                'email' => (string) ($claims['email'] ?? ''),
                'full_name' => (string) ($claims['name'] ?? 'Admin'),
            ],
        ]);
    }
}
