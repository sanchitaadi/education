<?php
declare(strict_types=1);

final class PublicController
{
    public static function health(): never
    {
        $dbState = 'not_configured';
        try {
            $name = (string) Env::get('DB_NAME', '');
            $user = (string) Env::get('DB_USER', '');
            if ($name !== '' && $user !== '') {
                Database::pdo()->query('SELECT 1');
                $dbState = 'connected';
            }
        } catch (Throwable) {
            $dbState = 'error';
        }

        Response::json([
            'success' => true,
            'status' => 'ok',
            'service' => 'vision-consultancy-v2-api',
            'php' => PHP_VERSION,
            'db' => $dbState,
        ]);
    }

    public static function listCourses(): never
    {
        $pdo = Database::pdo();
        $rows = $pdo->query(
            'SELECT id, slug, category, title, degree_tag, duration, eligibility, entrance_exams_json, career_options_json, summary
             FROM courses WHERE is_active = 1 ORDER BY sort_order ASC, id ASC'
        )->fetchAll();

        $courses = array_map(static function (array $r): array {
            $exams = json_decode((string) ($r['entrance_exams_json'] ?? '[]'), true);
            $careers = json_decode((string) ($r['career_options_json'] ?? '[]'), true);
            return [
                'id' => (string) $r['slug'],
                'dbId' => (int) $r['id'],
                'category' => (string) $r['category'],
                'title' => (string) $r['title'],
                'degreeTag' => (string) $r['degree_tag'],
                'duration' => (string) $r['duration'],
                'eligibility' => (string) $r['eligibility'],
                'entranceExams' => is_array($exams) ? array_values($exams) : [],
                'careerOptions' => is_array($careers) ? array_values($careers) : [],
                'summary' => (string) $r['summary'],
            ];
        }, $rows);

        Response::json(['success' => true, 'courses' => $courses]);
    }

    public static function listColleges(): never
    {
        $pdo = Database::pdo();
        $rows = $pdo->query(
            'SELECT id, slug, name, city, state, course_category, institution_type, exams_accepted_json, overview, recognition
             FROM colleges WHERE is_active = 1 ORDER BY sort_order ASC, id ASC'
        )->fetchAll();

        $colleges = array_map(static function (array $r): array {
            $exams = json_decode((string) ($r['exams_accepted_json'] ?? '[]'), true);
            return [
                'id' => (string) $r['slug'],
                'dbId' => (int) $r['id'],
                'name' => (string) $r['name'],
                'city' => (string) $r['city'],
                'state' => (string) $r['state'],
                'courseCategory' => (string) $r['course_category'],
                'institutionType' => (string) $r['institution_type'],
                'examsAccepted' => is_array($exams) ? array_values($exams) : [],
                'overview' => (string) $r['overview'],
                'recognition' => (string) $r['recognition'],
            ];
        }, $rows);

        Response::json(['success' => true, 'colleges' => $colleges]);
    }

    public static function listBlogs(): never
    {
        $pdo = Database::pdo();
        $rows = $pdo->query(
            'SELECT id, slug, category, title, read_time, updated_label, excerpt, content_json
             FROM blog_posts WHERE is_published = 1 ORDER BY id DESC'
        )->fetchAll();

        $blogs = array_map(static function (array $r): array {
            $content = json_decode((string) ($r['content_json'] ?? '[]'), true);
            return [
                'id' => (string) $r['slug'],
                'dbId' => (int) $r['id'],
                'category' => (string) $r['category'],
                'title' => (string) $r['title'],
                'readTime' => (string) $r['read_time'],
                'updatedLabel' => (string) $r['updated_label'],
                'excerpt' => (string) $r['excerpt'],
                'content' => is_array($content) ? array_values($content) : [],
            ];
        }, $rows);

        Response::json(['success' => true, 'blogs' => $blogs]);
    }

    public static function submitEnquiry(): never
    {
        $pdo = Database::pdo();
        $body = Response::getJsonBody();
        SpamGuard::verifySubmission($pdo, $body, 'enquiry', 6, 900);

        $fullName = Response::sanitize((string) ($body['full_name'] ?? ''), 120);
        $phone = Response::sanitize((string) ($body['phone'] ?? ''), 30);
        $emailRaw = Response::sanitize((string) ($body['email'] ?? ''), 160);
        $stage = Response::sanitize((string) ($body['student_stage'] ?? 'Class 12 Student'), 80);
        $interest = Response::sanitize((string) ($body['interest_area'] ?? 'General Counselling'), 120);
        $message = Response::sanitize((string) ($body['message'] ?? ''), 1500);
        $source = Response::sanitize((string) ($body['source'] ?? 'website'), 60);

        $isUnder18 = !empty($body['is_under_18']);
        $parentName = $isUnder18 ? Response::sanitize((string) ($body['parent_name'] ?? ''), 120) : '';
        $consentConfirmed = !empty($body['consent_confirmed']);
        $parentConsentConfirmed = $isUnder18 && !empty($body['parent_consent_confirmed']);

        if (strlen($fullName) < 2) {
            Response::error('Please enter the student or parent full name.', 422);
        }
        $digits = preg_replace('/\D+/', '', $phone) ?? '';
        if (strlen($digits) < 10 || strlen($digits) > 15) {
            Response::error('Please enter a valid 10-digit phone or WhatsApp number.', 422);
        }
        $email = null;
        if ($emailRaw !== '') {
            if (!filter_var($emailRaw, FILTER_VALIDATE_EMAIL)) {
                Response::error('Please enter a valid email address.', 422);
            }
            $email = $emailRaw;
        }
        if (!$consentConfirmed) {
            Response::error('Contact consent checkbox is required.', 422);
        }
        if ($isUnder18 && (strlen($parentName) < 2 || !$parentConsentConfirmed)) {
            Response::error('Parent or legal guardian name and consent are required for students under 18.', 422);
        }

        $refId = 'VEC-' . random_int(100000, 999999);

        $stmt = $pdo->prepare(
            'INSERT INTO enquiries
             (reference_id, full_name, phone, email, student_stage, interest_area, message,
              is_under_18, parent_name, consent_confirmed, parent_consent_confirmed, source, status)
             VALUES
             (:ref, :name, :phone, :email, :stage, :interest, :msg,
              :u18, :pname, :consent, :pconsent, :src, :status)'
        );
        $stmt->execute([
            ':ref' => $refId,
            ':name' => $fullName,
            ':phone' => $phone,
            ':email' => $email,
            ':stage' => $stage,
            ':interest' => $interest,
            ':msg' => $message !== '' ? $message : null,
            ':u18' => $isUnder18 ? 1 : 0,
            ':pname' => $parentName !== '' ? $parentName : null,
            ':consent' => 1,
            ':pconsent' => $parentConsentConfirmed ? 1 : 0,
            ':src' => $source,
            ':status' => 'new',
        ]);

        $id = (int) $pdo->lastInsertId();

        $mailBody = "New Counselling Enquiry — Vision Educational Consultancy (Delhi)\n"
            . "=================================================================\n"
            . "Reference ID: {$refId}\n"
            . "Name: {$fullName}\n"
            . "Phone: {$phone}\n"
            . "Email: " . ($email ?? 'Not provided') . "\n"
            . "Academic Stage: {$stage}\n"
            . "Area of Interest: {$interest}\n"
            . "Under 18 Student: " . ($isUnder18 ? "Yes (Parent/Guardian: {$parentName} — Consent Confirmed)" : 'No') . "\n"
            . "Contact Consent: Confirmed\n"
            . "Source: {$source}\n\n"
            . "Message:\n" . ($message !== '' ? $message : 'No additional notes.') . "\n";

        $emailed = Response::dispatchMail(
            "[New Enquiry {$refId}] {$fullName} — {$interest}",
            $mailBody,
            $email
        );

        Response::json([
            'success' => true,
            'id' => $id,
            'reference_id' => $refId,
            'emailed' => $emailed,
            'message' => 'Your counselling enquiry has been received.',
        ], 201);
    }

    public static function submitQuizLead(): never
    {
        $pdo = Database::pdo();
        $body = Response::getJsonBody();
        SpamGuard::verifySubmission($pdo, $body, 'quiz_lead', 6, 900);

        $fullName = Response::sanitize((string) ($body['full_name'] ?? ''), 120);
        $phone = Response::sanitize((string) ($body['phone'] ?? ''), 30);
        $emailRaw = Response::sanitize((string) ($body['email'] ?? ''), 160);
        $stage = Response::sanitize((string) ($body['student_stage'] ?? 'Class 12 Student'), 80);

        $isUnder18 = !empty($body['is_under_18']);
        $parentName = $isUnder18 ? Response::sanitize((string) ($body['parent_name'] ?? ''), 120) : '';
        $consentConfirmed = !empty($body['consent_confirmed']);
        $parentConsentConfirmed = $isUnder18 && !empty($body['parent_consent_confirmed']);
        $wantsCounselling = !isset($body['wants_counselling']) || !empty($body['wants_counselling']);

        if (strlen($fullName) < 2) {
            Response::error('Please enter your full name.', 422);
        }
        $digits = preg_replace('/\D+/', '', $phone) ?? '';
        if (strlen($digits) < 10 || strlen($digits) > 15) {
            Response::error('Please enter a valid 10-digit phone or WhatsApp number.', 422);
        }
        $email = null;
        if ($emailRaw !== '') {
            if (!filter_var($emailRaw, FILTER_VALIDATE_EMAIL)) {
                Response::error('Please enter a valid email address.', 422);
            }
            $email = $emailRaw;
        }
        if (!$consentConfirmed) {
            Response::error('Contact consent checkbox is required.', 422);
        }
        if ($isUnder18 && (strlen($parentName) < 2 || !$parentConsentConfirmed)) {
            Response::error('Parent or legal guardian name and consent are required for students under 18.', 422);
        }

        $scoresInput = is_array($body['scores'] ?? null) ? $body['scores'] : [];
        $cleanScores = [];
        foreach ($scoresInput as $k => $v) {
            $cleanKey = Response::sanitize((string) $k, 40);
            if ($cleanKey !== '') {
                $cleanScores[$cleanKey] = max(0, min(100, (int) $v));
            }
        }

        $streamsInput = is_array($body['top_streams'] ?? null) ? $body['top_streams'] : [];
        $cleanStreams = [];
        foreach (array_slice($streamsInput, 0, 5) as $s) {
            $cs = Response::sanitize((string) $s, 140);
            if ($cs !== '') {
                $cleanStreams[] = $cs;
            }
        }

        $reportCode = 'VEC-SC-' . random_int(100000, 999999);

        $stmt = $pdo->prepare(
            'INSERT INTO quiz_leads
             (report_code, full_name, phone, email, student_stage, scores_json, top_streams_json,
              is_under_18, parent_name, consent_confirmed, parent_consent_confirmed, wants_counselling)
             VALUES
             (:code, :name, :phone, :email, :stage, :scores, :streams,
              :u18, :pname, :consent, :pconsent, :wants)'
        );
        $stmt->execute([
            ':code' => $reportCode,
            ':name' => $fullName,
            ':phone' => $phone,
            ':email' => $email,
            ':stage' => $stage,
            ':scores' => json_encode($cleanScores, JSON_UNESCAPED_UNICODE),
            ':streams' => json_encode($cleanStreams, JSON_UNESCAPED_UNICODE),
            ':u18' => $isUnder18 ? 1 : 0,
            ':pname' => $parentName !== '' ? $parentName : null,
            ':consent' => 1,
            ':pconsent' => $parentConsentConfirmed ? 1 : 0,
            ':wants' => $wantsCounselling ? 1 : 0,
        ]);

        $id = (int) $pdo->lastInsertId();

        $scoresLines = [];
        foreach ($cleanScores as $dim => $pct) {
            $scoresLines[] = "  - {$dim}: {$pct}%";
        }

        $mailBody = "New Indicative Career Self-Check Lead — Vision Educational Consultancy\n"
            . "=====================================================================\n"
            . "Report Code: {$reportCode}\n"
            . "Name: {$fullName}\n"
            . "Phone: {$phone}\n"
            . "Email: " . ($email ?? 'Not provided') . "\n"
            . "Stage: {$stage}\n"
            . "Under 18 Student: " . ($isUnder18 ? "Yes (Parent/Guardian: {$parentName} — Consent Confirmed)" : 'No') . "\n"
            . "Counsellor Review Requested: " . ($wantsCounselling ? 'Yes' : 'No') . "\n\n"
            . "Top 3 Suggested Streams:\n  1. " . implode("\n  - ", $cleanStreams) . "\n\n"
            . "Indicative Radar Scores (Not a Certified Psychometric Test):\n"
            . implode("\n", $scoresLines) . "\n";

        $emailed = Response::dispatchMail(
            "[Career Self-Check {$reportCode}] {$fullName}",
            $mailBody,
            $email
        );

        Response::json([
            'success' => true,
            'id' => $id,
            'report_code' => $reportCode,
            'emailed' => $emailed,
            'message' => 'Self-check results saved and counsellor session requested.',
        ], 201);
    }
}
