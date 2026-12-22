<?php
declare(strict_types=1);

final class AdminController
{
    private const ALLOWED_COURSE_CATEGORIES = [
        'Medical',
        'Engineering',
        'Management',
        'BBA/BCA',
        'Law',
        'Education',
        'Study Abroad',
    ];

    private const ALLOWED_BLOG_CATEGORIES = [
        'Stream Guidance',
        'Medical & NEET',
        'Engineering & CUET',
        'Law & Mgmt',
        'Study Abroad',
    ];

    private const ALLOWED_STATUSES = ['new', 'contacted', 'scheduled', 'closed'];

    public static function dashboard(): never
    {
        Auth::requireAdmin();
        $pdo = Database::pdo();

        $stats = [
            'enquiries_total' => (int) $pdo->query('SELECT COUNT(*) FROM enquiries')->fetchColumn(),
            'enquiries_new' => (int) $pdo->query("SELECT COUNT(*) FROM enquiries WHERE status = 'new'")->fetchColumn(),
            'quiz_leads_total' => (int) $pdo->query('SELECT COUNT(*) FROM quiz_leads')->fetchColumn(),
            'courses_total' => (int) $pdo->query('SELECT COUNT(*) FROM courses WHERE is_active = 1')->fetchColumn(),
            'colleges_total' => (int) $pdo->query('SELECT COUNT(*) FROM colleges WHERE is_active = 1')->fetchColumn(),
            'blogs_total' => (int) $pdo->query('SELECT COUNT(*) FROM blog_posts WHERE is_published = 1')->fetchColumn(),
        ];

        Response::json(['success' => true, 'stats' => $stats]);
    }

    public static function listEnquiries(): never
    {
        Auth::requireAdmin();
        $pdo = Database::pdo();

        $rows = $pdo->query(
            'SELECT id, reference_id, full_name, phone, email, student_stage, interest_area, message,
                    is_under_18, parent_name, consent_confirmed, parent_consent_confirmed, source, status, created_at
             FROM enquiries ORDER BY id DESC LIMIT 300'
        )->fetchAll();

        $enquiries = array_map(static function (array $r): array {
            $r['id'] = (int) $r['id'];
            $r['is_under_18'] = (bool) $r['is_under_18'];
            $r['consent_confirmed'] = (bool) $r['consent_confirmed'];
            $r['parent_consent_confirmed'] = (bool) $r['parent_consent_confirmed'];
            return $r;
        }, $rows);

        Response::json(['success' => true, 'enquiries' => $enquiries]);
    }

    public static function updateEnquiryStatus(int $id): never
    {
        Auth::requireAdmin();
        $body = Response::getJsonBody();
        $status = (string) ($body['status'] ?? '');

        if (!in_array($status, self::ALLOWED_STATUSES, true)) {
            Response::error('Invalid enquiry status.', 422);
        }

        $pdo = Database::pdo();
        $stmt = $pdo->prepare('UPDATE enquiries SET status = :status WHERE id = :id');
        $stmt->execute([':status' => $status, ':id' => $id]);

        Response::json(['success' => true, 'message' => 'Enquiry status updated.']);
    }

    public static function exportEnquiriesCsv(): never
    {
        Auth::requireAdmin();
        $pdo = Database::pdo();
        $rows = $pdo->query(
            'SELECT reference_id, full_name, phone, email, student_stage, interest_area,
                    is_under_18, parent_name, consent_confirmed, parent_consent_confirmed,
                    status, source, message, created_at
             FROM enquiries ORDER BY id DESC'
        )->fetchAll();

        self::streamCsv(
            'vision-enquiries.csv',
            ['Reference', 'Full Name', 'Phone', 'Email', 'Stage', 'Interest Area', 'Under 18', 'Parent Name', 'Consent', 'Parent Consent', 'Status', 'Source', 'Message', 'Created At'],
            array_map(static fn(array $r): array => [
                $r['reference_id'],
                $r['full_name'],
                $r['phone'],
                $r['email'] ?? '',
                $r['student_stage'],
                $r['interest_area'],
                $r['is_under_18'] ? 'Yes' : 'No',
                $r['parent_name'] ?? '',
                $r['consent_confirmed'] ? 'Yes' : 'No',
                $r['parent_consent_confirmed'] ? 'Yes' : 'No',
                $r['status'],
                $r['source'],
                $r['message'] ?? '',
                $r['created_at'],
            ], $rows)
        );
    }

    public static function listQuizLeads(): never
    {
        Auth::requireAdmin();
        $pdo = Database::pdo();

        $rows = $pdo->query(
            'SELECT id, report_code, full_name, phone, email, student_stage, scores_json, top_streams_json,
                    is_under_18, parent_name, consent_confirmed, parent_consent_confirmed, wants_counselling, created_at
             FROM quiz_leads ORDER BY id DESC LIMIT 300'
        )->fetchAll();

        $leads = array_map(static function (array $r): array {
            $scores = json_decode((string) ($r['scores_json'] ?? '{}'), true);
            $streams = json_decode((string) ($r['top_streams_json'] ?? '[]'), true);
            return [
                'id' => (int) $r['id'],
                'report_code' => (string) $r['report_code'],
                'full_name' => (string) $r['full_name'],
                'phone' => (string) $r['phone'],
                'email' => $r['email'],
                'student_stage' => (string) $r['student_stage'],
                'scores' => is_array($scores) ? $scores : [],
                'top_streams' => is_array($streams) ? array_values($streams) : [],
                'is_under_18' => (bool) $r['is_under_18'],
                'parent_name' => $r['parent_name'],
                'consent_confirmed' => (bool) $r['consent_confirmed'],
                'parent_consent_confirmed' => (bool) $r['parent_consent_confirmed'],
                'wants_counselling' => (bool) $r['wants_counselling'],
                'created_at' => (string) $r['created_at'],
            ];
        }, $rows);

        Response::json(['success' => true, 'quiz_leads' => $leads]);
    }

    public static function exportQuizLeadsCsv(): never
    {
        Auth::requireAdmin();
        $pdo = Database::pdo();
        $rows = $pdo->query(
            'SELECT report_code, full_name, phone, email, student_stage, top_streams_json, scores_json,
                    is_under_18, parent_name, parent_consent_confirmed, created_at
             FROM quiz_leads ORDER BY id DESC'
        )->fetchAll();

        self::streamCsv(
            'vision-quiz-leads.csv',
            ['Report Code', 'Full Name', 'Phone', 'Email', 'Stage', 'Top 3 Streams', 'Scores JSON', 'Under 18', 'Parent Name', 'Parent Consent', 'Created At'],
            array_map(static function (array $r): array {
                $streams = json_decode((string) ($r['top_streams_json'] ?? '[]'), true);
                return [
                    $r['report_code'],
                    $r['full_name'],
                    $r['phone'],
                    $r['email'] ?? '',
                    $r['student_stage'],
                    is_array($streams) ? implode(' | ', $streams) : '',
                    (string) ($r['scores_json'] ?? '{}'),
                    $r['is_under_18'] ? 'Yes' : 'No',
                    $r['parent_name'] ?? '',
                    $r['parent_consent_confirmed'] ? 'Yes' : 'No',
                    $r['created_at'],
                ];
            }, $rows)
        );
    }

    // --- COURSES CRUD ---
    public static function saveCourse(?int $id = null): never
    {
        Auth::requireAdmin();
        $body = Response::getJsonBody();

        $title = Response::sanitize((string) ($body['title'] ?? ''), 200);
        $category = Response::sanitize((string) ($body['category'] ?? ''), 40);
        $degreeTag = Response::sanitize((string) ($body['degree_tag'] ?? $body['degreeTag'] ?? ''), 100);
        $duration = Response::sanitize((string) ($body['duration'] ?? ''), 120);
        $eligibility = Response::sanitize((string) ($body['eligibility'] ?? ''), 600);
        $summary = Response::sanitize((string) ($body['summary'] ?? ''), 800);
        $slug = self::makeSlug((string) ($body['slug'] ?? $title));

        $exams = self::sanitizeStringArray($body['entrance_exams'] ?? $body['entranceExams'] ?? []);
        $careers = self::sanitizeStringArray($body['career_options'] ?? $body['careerOptions'] ?? []);

        if ($title === '' || !in_array($category, self::ALLOWED_COURSE_CATEGORIES, true)) {
            Response::error('Valid course title and category are required.', 422);
        }

        $pdo = Database::pdo();
        if ($id !== null) {
            $stmt = $pdo->prepare(
                'UPDATE courses
                 SET slug = :slug, category = :cat, title = :title, degree_tag = :dtag, duration = :dur,
                     eligibility = :elig, entrance_exams_json = :exams, career_options_json = :careers, summary = :summary
                 WHERE id = :id'
            );
            $stmt->execute([
                ':slug' => $slug,
                ':cat' => $category,
                ':title' => $title,
                ':dtag' => $degreeTag,
                ':dur' => $duration,
                ':elig' => $eligibility,
                ':exams' => json_encode($exams, JSON_UNESCAPED_UNICODE),
                ':careers' => json_encode($careers, JSON_UNESCAPED_UNICODE),
                ':summary' => $summary,
                ':id' => $id,
            ]);
            Response::json(['success' => true, 'id' => $id, 'message' => 'Course updated.']);
        }

        $stmt = $pdo->prepare(
            'INSERT INTO courses (slug, category, title, degree_tag, duration, eligibility, entrance_exams_json, career_options_json, summary)
             VALUES (:slug, :cat, :title, :dtag, :dur, :elig, :exams, :careers, :summary)'
        );
        $stmt->execute([
            ':slug' => self::ensureUniqueSlug($pdo, 'courses', $slug),
            ':cat' => $category,
            ':title' => $title,
            ':dtag' => $degreeTag,
            ':dur' => $duration,
            ':elig' => $eligibility,
            ':exams' => json_encode($exams, JSON_UNESCAPED_UNICODE),
            ':careers' => json_encode($careers, JSON_UNESCAPED_UNICODE),
            ':summary' => $summary,
        ]);

        Response::json(['success' => true, 'id' => (int) $pdo->lastInsertId(), 'message' => 'Course created.'], 201);
    }

    public static function deleteCourse(int $id): never
    {
        Auth::requireAdmin();
        $pdo = Database::pdo();
        $pdo->prepare('DELETE FROM courses WHERE id = :id')->execute([':id' => $id]);
        Response::json(['success' => true, 'message' => 'Course deleted.']);
    }

    // --- COLLEGES CRUD ---
    public static function saveCollege(?int $id = null): never
    {
        Auth::requireAdmin();
        $body = Response::getJsonBody();

        $name = Response::sanitize((string) ($body['name'] ?? ''), 200);
        $city = Response::sanitize((string) ($body['city'] ?? ''), 80);
        $state = Response::sanitize((string) ($body['state'] ?? ''), 80);
        $category = Response::sanitize((string) ($body['course_category'] ?? $body['courseCategory'] ?? ''), 40);
        $type = Response::sanitize((string) ($body['institution_type'] ?? $body['institutionType'] ?? ''), 140);
        $recognition = Response::sanitize((string) ($body['recognition'] ?? ''), 140);
        $overview = Response::sanitize((string) ($body['overview'] ?? ''), 800);
        $exams = self::sanitizeStringArray($body['exams_accepted'] ?? $body['examsAccepted'] ?? []);
        $slug = self::makeSlug((string) ($body['slug'] ?? $name));

        if ($name === '' || $city === '' || !in_array($category, self::ALLOWED_COURSE_CATEGORIES, true)) {
            Response::error('Valid college name, city, and course category are required.', 422);
        }

        $pdo = Database::pdo();
        if ($id !== null) {
            $stmt = $pdo->prepare(
                'UPDATE colleges
                 SET slug = :slug, name = :name, city = :city, state = :state, course_category = :cat,
                     institution_type = :itype, exams_accepted_json = :exams, overview = :overview, recognition = :rec
                 WHERE id = :id'
            );
            $stmt->execute([
                ':slug' => $slug,
                ':name' => $name,
                ':city' => $city,
                ':state' => $state,
                ':cat' => $category,
                ':itype' => $type,
                ':exams' => json_encode($exams, JSON_UNESCAPED_UNICODE),
                ':overview' => $overview,
                ':rec' => $recognition,
                ':id' => $id,
            ]);
            Response::json(['success' => true, 'id' => $id, 'message' => 'College updated.']);
        }

        $stmt = $pdo->prepare(
            'INSERT INTO colleges (slug, name, city, state, course_category, institution_type, exams_accepted_json, overview, recognition)
             VALUES (:slug, :name, :city, :state, :cat, :itype, :exams, :overview, :rec)'
        );
        $stmt->execute([
            ':slug' => self::ensureUniqueSlug($pdo, 'colleges', $slug),
            ':name' => $name,
            ':city' => $city,
            ':state' => $state,
            ':cat' => $category,
            ':itype' => $type,
            ':exams' => json_encode($exams, JSON_UNESCAPED_UNICODE),
            ':overview' => $overview,
            ':rec' => $recognition,
        ]);

        Response::json(['success' => true, 'id' => (int) $pdo->lastInsertId(), 'message' => 'College created.'], 201);
    }

    public static function deleteCollege(int $id): never
    {
        Auth::requireAdmin();
        $pdo = Database::pdo();
        $pdo->prepare('DELETE FROM colleges WHERE id = :id')->execute([':id' => $id]);
        Response::json(['success' => true, 'message' => 'College deleted.']);
    }

    // --- BLOG POSTS CRUD ---
    public static function saveBlog(?int $id = null): never
    {
        Auth::requireAdmin();
        $body = Response::getJsonBody();

        $title = Response::sanitize((string) ($body['title'] ?? ''), 220);
        $category = Response::sanitize((string) ($body['category'] ?? ''), 60);
        $readTime = Response::sanitize((string) ($body['read_time'] ?? $body['readTime'] ?? '4 min read'), 40);
        $updatedLabel = Response::sanitize((string) ($body['updated_label'] ?? $body['updatedLabel'] ?? 'Exam Update'), 60);
        $excerpt = Response::sanitize((string) ($body['excerpt'] ?? ''), 600);
        $content = self::sanitizeStringArray($body['content'] ?? [], 2500);
        $slug = self::makeSlug((string) ($body['slug'] ?? $title));

        if ($title === '' || !in_array($category, self::ALLOWED_BLOG_CATEGORIES, true)) {
            Response::error('Valid article title and category are required.', 422);
        }

        $pdo = Database::pdo();
        if ($id !== null) {
            $stmt = $pdo->prepare(
                'UPDATE blog_posts
                 SET slug = :slug, category = :cat, title = :title, read_time = :rt,
                     updated_label = :ul, excerpt = :excerpt, content_json = :content
                 WHERE id = :id'
            );
            $stmt->execute([
                ':slug' => $slug,
                ':cat' => $category,
                ':title' => $title,
                ':rt' => $readTime,
                ':ul' => $updatedLabel,
                ':excerpt' => $excerpt,
                ':content' => json_encode($content, JSON_UNESCAPED_UNICODE),
                ':id' => $id,
            ]);
            Response::json(['success' => true, 'id' => $id, 'message' => 'Article updated.']);
        }

        $stmt = $pdo->prepare(
            'INSERT INTO blog_posts (slug, category, title, read_time, updated_label, excerpt, content_json)
             VALUES (:slug, :cat, :title, :rt, :ul, :excerpt, :content)'
        );
        $stmt->execute([
            ':slug' => self::ensureUniqueSlug($pdo, 'blog_posts', $slug),
            ':cat' => $category,
            ':title' => $title,
            ':rt' => $readTime,
            ':ul' => $updatedLabel,
            ':excerpt' => $excerpt,
            ':content' => json_encode($content, JSON_UNESCAPED_UNICODE),
        ]);

        Response::json(['success' => true, 'id' => (int) $pdo->lastInsertId(), 'message' => 'Article published.'], 201);
    }

    public static function deleteBlog(int $id): never
    {
        Auth::requireAdmin();
        $pdo = Database::pdo();
        $pdo->prepare('DELETE FROM blog_posts WHERE id = :id')->execute([':id' => $id]);
        Response::json(['success' => true, 'message' => 'Article deleted.']);
    }

    // --- HELPERS ---
    private static function makeSlug(string $text): string
    {
        $s = strtolower(trim(preg_replace('/[^a-zA-Z0-9]+/', '-', $text) ?? '', '-'));
        return $s !== '' ? substr($s, 0, 90) : 'item-' . random_int(1000, 9999);
    }

    private static function ensureUniqueSlug(PDO $pdo, string $table, string $baseSlug): string
    {
        $slug = $baseSlug;
        $i = 1;
        while (true) {
            $stmt = $pdo->prepare("SELECT COUNT(*) FROM {$table} WHERE slug = :slug");
            $stmt->execute([':slug' => $slug]);
            if ((int) $stmt->fetchColumn() === 0) {
                return $slug;
            }
            $i++;
            $slug = substr($baseSlug, 0, 82) . '-' . $i;
        }
    }

    private static function sanitizeStringArray(mixed $value, int $maxItemLen = 160): array
    {
        if (!is_array($value)) {
            return [];
        }
        $out = [];
        foreach ($value as $item) {
            $clean = Response::sanitize((string) $item, $maxItemLen);
            if ($clean !== '') {
                $out[] = $clean;
            }
        }
        return $out;
    }

    private static function streamCsv(string $filename, array $headers, array $rows): never
    {
        header('Content-Type: text/csv; charset=utf-8');
        header('Content-Disposition: attachment; filename="' . $filename . '"');
        header('X-Content-Type-Options: nosniff');

        $out = fopen('php://output', 'w');
        if ($out !== false) {
            // UTF-8 BOM for clean Excel opening
            fwrite($out, "\xEF\xBB\xBF");
            fputcsv($out, $headers);
            foreach ($rows as $row) {
                $safe = array_map(static function ($cell): string {
                    $s = (string) $cell;
                    if ($s !== '' && in_array($s[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
                        return "'" . $s;
                    }
                    return $s;
                }, $row);
                fputcsv($out, $safe);
            }
            fclose($out);
        }
        exit;
    }
}
