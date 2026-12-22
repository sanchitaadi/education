<?php
declare(strict_types=1);

/**
 * Vision Educational Consultancy (v2) — 1-Click cPanel Installer
 * Upload into public_html/, visit https://yourdomain.com/cpanel_setup.php,
 * complete setup, then click "Delete Installer" for security.
 */

$errors = [];
$messages = [];
$done = false;

// Optional self-destruct after completion
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'self_delete') {
    $deleted = @unlink(__FILE__);
    header('Content-Type: text/html; charset=utf-8');
    echo $deleted
        ? '<!doctype html><body style="font-family:sans-serif;background:#0A1128;color:#F7F5F0;padding:48px;text-align:center;"><h2>Installer Removed Safely</h2><p><code>cpanel_setup.php</code> has been deleted. <a style="color:#F4B942" href="/admin/">Open Staff Admin Panel →</a></p></body>'
        : '<!doctype html><body style="font-family:sans-serif;background:#0A1128;color:#F7F5F0;padding:48px;text-align:center;"><h2>Manual Delete Required</h2><p>Please delete <code>public_html/cpanel_setup.php</code> in cPanel File Manager.</p></body>';
    exit;
}

$phpOk = version_compare(PHP_VERSION, '8.1.0', '>=');
$pdoOk = extension_loaded('pdo_mysql');
$apiDir = __DIR__ . DIRECTORY_SEPARATOR . 'api';
$sqlCandidates = [
    $apiDir . DIRECTORY_SEPARATOR . 'database' . DIRECTORY_SEPARATOR . 'database.sql',
    __DIR__ . DIRECTORY_SEPARATOR . 'database' . DIRECTORY_SEPARATOR . 'database.sql',
    dirname(__DIR__) . DIRECTORY_SEPARATOR . 'database' . DIRECTORY_SEPARATOR . 'database.sql',
];
$sqlPath = null;
foreach ($sqlCandidates as $cand) {
    if (is_file($cand) && is_readable($cand)) {
        $sqlPath = $cand;
        break;
    }
}

$defaultDomain = (isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? 'https' : 'http')
    . '://' . ($_SERVER['HTTP_HOST'] ?? 'www.visioneducationalconsultancy.org');

if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'install') {
    $dbHost = trim((string) ($_POST['db_host'] ?? 'localhost'));
    $dbPort = trim((string) ($_POST['db_port'] ?? '3306'));
    $dbName = trim((string) ($_POST['db_name'] ?? ''));
    $dbUser = trim((string) ($_POST['db_user'] ?? ''));
    $dbPass = (string) ($_POST['db_pass'] ?? '');

    $siteUrl = rtrim(trim((string) ($_POST['site_url'] ?? $defaultDomain)), '/');
    $notifyEmail = trim((string) ($_POST['notify_email'] ?? ''));
    $fromEmail = trim((string) ($_POST['from_email'] ?? 'no-reply@visioneducationalconsultancy.org'));

    $adminName = trim((string) ($_POST['admin_name'] ?? 'Principal Counsellor'));
    $adminEmail = strtolower(trim((string) ($_POST['admin_email'] ?? '')));
    $adminPass = (string) ($_POST['admin_pass'] ?? '');

    if (!$phpOk || !$pdoOk) {
        $errors[] = 'PHP 8.1+ (8.2 recommended) and PDO MySQL extension are required.';
    }
    if ($sqlPath === null) {
        $errors[] = 'Could not locate database.sql inside api/database/database.sql.';
    }
    if ($dbName === '' || $dbUser === '') {
        $errors[] = 'MySQL Database Name and Database User are required.';
    }
    if (!filter_var($adminEmail, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Enter a valid Admin login email address.';
    }
    if (strlen($adminPass) < 8) {
        $errors[] = 'Admin password must be at least 8 characters long.';
    }

    if (empty($errors)) {
        try {
            $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4', $dbHost, $dbPort, $dbName);
            $pdo = new PDO($dsn, $dbUser, $dbPass, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ]);
            $messages[] = 'Connected to MySQL database successfully.';

            // Execute schema + seed statements safely
            $sql = (string) file_get_contents((string) $sqlPath);
            $statements = preg_split('/;\s*(?:\r?\n|$)/', $sql) ?: [];
            $executed = 0;
            foreach ($statements as $stmtSql) {
                $clean = trim(preg_replace('/^\s*--.*$/m', '', $stmtSql) ?? '');
                if ($clean === '') {
                    continue;
                }
                $pdo->exec($clean);
                $executed++;
            }
            $messages[] = "Imported schema and seeded tables ({$executed} SQL statements applied).";

            // Upsert Admin User
            $hash = password_hash($adminPass, PASSWORD_BCRYPT, ['cost' => 11]);
            $stmt = $pdo->prepare(
                'INSERT INTO admin_users (full_name, email, password_hash, is_active)
                 VALUES (:name, :email, :hash, 1)
                 ON DUPLICATE KEY UPDATE full_name = VALUES(full_name), password_hash = VALUES(password_hash), is_active = 1'
            );
            $stmt->execute([':name' => $adminName, ':email' => $adminEmail, ':hash' => $hash]);
            $messages[] = "Admin account configured for {$adminEmail}.";

            // Write api/.env (protected by .htaccess)
            $jwtSecret = bin2hex(random_bytes(32));
            $parsedHost = parse_url($siteUrl, PHP_URL_HOST) ?: '';
            $origins = [$siteUrl];
            if (str_starts_with($parsedHost, 'www.')) {
                $origins[] = str_replace('://www.', '://', $siteUrl);
            } elseif ($parsedHost !== '' && !str_contains($parsedHost, 'localhost')) {
                $origins[] = str_replace('://', '://www.', $siteUrl);
            }

            $envTarget = is_dir($apiDir)
                ? ($apiDir . DIRECTORY_SEPARATOR . '.env')
                : (__DIR__ . DIRECTORY_SEPARATOR . '.env');

            $envContent = "# Generated by cpanel_setup.php on " . date('c') . "\n"
                . "APP_ENV=production\n"
                . "APP_URL=\"{$siteUrl}\"\n"
                . "CORS_ALLOWED_ORIGINS=\"" . implode(',', array_unique($origins)) . "\"\n"
                . "DB_HOST=\"" . addslashes($dbHost) . "\"\n"
                . "DB_PORT=\"" . addslashes($dbPort) . "\"\n"
                . "DB_NAME=\"" . addslashes($dbName) . "\"\n"
                . "DB_USER=\"" . addslashes($dbUser) . "\"\n"
                . "DB_PASS=\"" . addslashes($dbPass) . "\"\n"
                . "JWT_SECRET=\"{$jwtSecret}\"\n"
                . "JWT_TTL_SECONDS=43200\n"
                . "MAIL_FROM_ADDRESS=\"" . addslashes($fromEmail) . "\"\n"
                . "MAIL_FROM_NAME=\"Vision Educational Consultancy\"\n"
                . "ADMIN_NOTIFY_EMAIL=\"" . addslashes($notifyEmail !== '' ? $notifyEmail : '[CONFIRM WITH CLIENT]') . "\"\n";

            if (@file_put_contents($envTarget, $envContent) === false) {
                throw new RuntimeException("Could not write {$envTarget}. Check folder write permissions.");
            }
            @chmod($envTarget, 0600);
            $messages[] = 'Wrote secure API environment file (' . basename(dirname($envTarget)) . '/.env) with 64-char JWT secret.';
            $done = true;
        } catch (Throwable $e) {
            $errors[] = 'Setup error: ' . $e->getMessage();
        }
    }
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>cPanel 1-Click Setup — Vision Educational Consultancy</title>
  <style>
    :root { --navy:#0A1128; --card:#121C3D; --gold:#F4B942; --teal:#2EC4B6; --ink:#F7F5F0; }
    * { box-sizing:border-box; }
    body { margin:0; font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif; background:var(--navy); color:var(--ink); padding:32px 16px; }
    .wrap { max-width:680px; margin:0 auto; background:var(--card); border:1px solid rgba(247,245,240,.12); border-radius:24px; padding:32px; box-shadow:0 24px 60px rgba(0,0,0,.45); }
    h1 { margin:0 0 6px; font-size:24px; }
    .sub { color:rgba(247,245,240,.7); font-size:13px; margin:0 0 22px; }
    .checks { display:flex; flex-wrap:wrap; gap:10px; margin-bottom:22px; font-size:12px; }
    .pill { padding:6px 12px; border-radius:999px; background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.12); }
    .ok { border-color:rgba(46,196,182,.5); color:var(--teal); }
    .bad { border-color:rgba(248,113,113,.6); color:#fca5a5; }
    .grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
    @media(max-width:600px){ .grid{ grid-template-columns:1fr; } }
    label { display:block; font-size:12px; font-weight:600; color:rgba(247,245,240,.85); margin-bottom:5px; }
    input { width:100%; padding:11px 13px; border-radius:12px; border:1px solid rgba(247,245,240,.16); background:var(--navy); color:var(--ink); font-size:14px; }
    .section { margin-top:20px; padding-top:16px; border-top:1px solid rgba(247,245,240,.1); }
    .section h2 { margin:0 0 12px; font-size:13px; letter-spacing:.14em; text-transform:uppercase; color:var(--gold); }
    .btn { margin-top:22px; width:100%; padding:14px; border-radius:999px; border:none; background:var(--gold); color:var(--navy); font-weight:700; font-size:14px; cursor:pointer; }
    .btn-danger { background:#ef4444; color:#fff; }
    .alert { padding:12px 15px; border-radius:12px; font-size:13px; margin-bottom:16px; }
    .alert-err { background:rgba(239,68,68,.15); border:1px solid rgba(248,113,113,.4); color:#fecaca; }
    .alert-ok { background:rgba(46,196,182,.15); border:1px solid rgba(46,196,182,.45); color:#ccfbf1; }
    a { color:var(--gold); }
  </style>
</head>
<body>
  <div class="wrap">
    <span style="font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--teal);font-weight:700;">Vision Educational Consultancy • Delhi</span>
    <h1>cPanel 1-Click Backend Installer</h1>
    <p class="sub">Imports MySQL tables &amp; seed data, creates your password-protected Admin account, and writes <code>api/.env</code>.</p>

    <div class="checks">
      <span class="pill <?= $phpOk ? 'ok' : 'bad' ?>">PHP <?= htmlspecialchars(PHP_VERSION) ?></span>
      <span class="pill <?= $pdoOk ? 'ok' : 'bad' ?>">PDO MySQL: <?= $pdoOk ? 'Ready' : 'Missing' ?></span>
      <span class="pill <?= $sqlPath ? 'ok' : 'bad' ?>">SQL Schema: <?= $sqlPath ? 'Found' : 'Missing' ?></span>
    </div>

    <?php foreach ($errors as $err): ?>
      <div class="alert alert-err"><?= htmlspecialchars($err) ?></div>
    <?php endforeach; ?>

    <?php if ($done): ?>
      <div class="alert alert-ok">
        <strong>Installation Complete!</strong>
        <ul style="margin:8px 0 0;padding-left:18px;">
          <?php foreach ($messages as $m): ?>
            <li><?= htmlspecialchars($m) ?></li>
          <?php endforeach; ?>
        </ul>
      </div>
      <p style="font-size:13px;line-height:1.6;">
        Verify API health: <a href="/api/v1/health" target="_blank">/api/v1/health</a><br />
        Open Staff Admin Panel: <a href="/admin/">/admin/</a>
      </p>
      <form method="post">
        <input type="hidden" name="action" value="self_delete" />
        <button class="btn btn-danger" type="submit">Delete cpanel_setup.php Now (Recommended Security Step)</button>
      </form>
    <?php else: ?>
      <form method="post">
        <input type="hidden" name="action" value="install" />

        <div class="section" style="margin-top:0;padding-top:0;border-top:none;">
          <h2>1. cPanel MySQL Database</h2>
          <div class="grid">
            <div><label>DB Host</label><input name="db_host" value="localhost" required /></div>
            <div><label>DB Port</label><input name="db_port" value="3306" required /></div>
            <div><label>Database Name *</label><input name="db_name" placeholder="cpaneluser_vision_v2" required /></div>
            <div><label>Database User *</label><input name="db_user" placeholder="cpaneluser_dbadmin" required /></div>
            <div style="grid-column:1/-1;"><label>Database Password</label><input type="password" name="db_pass" /></div>
          </div>
        </div>

        <div class="section">
          <h2>2. Site URL &amp; Lead Email Alerts</h2>
          <div class="grid">
            <div style="grid-column:1/-1;"><label>Live Website URL</label><input name="site_url" value="<?= htmlspecialchars($defaultDomain) ?>" required /></div>
            <div><label>Client Notification Email</label><input type="email" name="notify_email" placeholder="Leave blank until confirmed with client" /></div>
            <div><label>Sender (From) Address</label><input type="email" name="from_email" value="no-reply@visioneducationalconsultancy.org" /></div>
          </div>
        </div>

        <div class="section">
          <h2>3. Create Staff Admin Login</h2>
          <div class="grid">
            <div><label>Admin Full Name *</label><input name="admin_name" value="Vision Admin Desk" required /></div>
            <div><label>Admin Email *</label><input type="email" name="admin_email" placeholder="admin@visioneducationalconsultancy.org" required /></div>
            <div style="grid-column:1/-1;"><label>Strong Admin Password (min 8 chars) *</label><input type="password" name="admin_pass" minlength="8" required /></div>
          </div>
        </div>

        <button class="btn" type="submit">Install Database &amp; Configure Website</button>
      </form>
    <?php endif; ?>
  </div>
</body>
</html>
