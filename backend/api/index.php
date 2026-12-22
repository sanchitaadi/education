<?php
declare(strict_types=1);

require_once __DIR__ . '/config/env.php';
require_once __DIR__ . '/config/response.php';
require_once __DIR__ . '/config/cors.php';
require_once __DIR__ . '/config/db.php';
require_once __DIR__ . '/config/auth.php';
require_once __DIR__ . '/config/spam_guard.php';

require_once __DIR__ . '/controllers/PublicController.php';
require_once __DIR__ . '/controllers/AuthController.php';
require_once __DIR__ . '/controllers/AdminController.php';

Env::load();
Cors::handle();

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
$uriPath = (string) parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);

// Normalize /api/v1/... or /v1/... regardless of cPanel subfolder
$route = preg_replace('#^.*/api/v1#i', '', $uriPath) ?? $uriPath;
$route = preg_replace('#^/v1#i', '', $route) ?? $route;
$route = '/' . trim($route, '/');

try {
    // Public endpoints
    if ($method === 'GET' && ($route === '/health' || $route === '/')) {
        PublicController::health();
    }
    if ($method === 'GET' && $route === '/courses') {
        PublicController::listCourses();
    }
    if ($method === 'GET' && $route === '/colleges') {
        PublicController::listColleges();
    }
    if ($method === 'GET' && $route === '/blogs') {
        PublicController::listBlogs();
    }
    if ($method === 'POST' && $route === '/enquiries') {
        PublicController::submitEnquiry();
    }
    if ($method === 'POST' && $route === '/quiz-leads') {
        PublicController::submitQuizLead();
    }

    // Auth endpoints
    if ($method === 'POST' && $route === '/auth/login') {
        AuthController::login();
    }
    if ($method === 'GET' && $route === '/auth/me') {
        AuthController::me();
    }

    // Protected Admin endpoints
    if ($method === 'GET' && $route === '/admin/dashboard') {
        AdminController::dashboard();
    }
    if ($method === 'GET' && $route === '/admin/enquiries') {
        AdminController::listEnquiries();
    }
    if ($method === 'GET' && $route === '/admin/enquiries/export') {
        AdminController::exportEnquiriesCsv();
    }
    if ($method === 'PATCH' && preg_match('#^/admin/enquiries/(\d+)$#', $route, $m)) {
        AdminController::updateEnquiryStatus((int) $m[1]);
    }
    if ($method === 'GET' && $route === '/admin/quiz-leads') {
        AdminController::listQuizLeads();
    }
    if ($method === 'GET' && $route === '/admin/quiz-leads/export') {
        AdminController::exportQuizLeadsCsv();
    }

    // Admin Courses CRUD
    if ($method === 'POST' && $route === '/admin/courses') {
        AdminController::saveCourse(null);
    }
    if ($method === 'PUT' && preg_match('#^/admin/courses/(\d+)$#', $route, $m)) {
        AdminController::saveCourse((int) $m[1]);
    }
    if ($method === 'DELETE' && preg_match('#^/admin/courses/(\d+)$#', $route, $m)) {
        AdminController::deleteCourse((int) $m[1]);
    }

    // Admin Colleges CRUD
    if ($method === 'POST' && $route === '/admin/colleges') {
        AdminController::saveCollege(null);
    }
    if ($method === 'PUT' && preg_match('#^/admin/colleges/(\d+)$#', $route, $m)) {
        AdminController::saveCollege((int) $m[1]);
    }
    if ($method === 'DELETE' && preg_match('#^/admin/colleges/(\d+)$#', $route, $m)) {
        AdminController::deleteCollege((int) $m[1]);
    }

    // Admin Blogs CRUD
    if ($method === 'POST' && $route === '/admin/blogs') {
        AdminController::saveBlog(null);
    }
    if ($method === 'PUT' && preg_match('#^/admin/blogs/(\d+)$#', $route, $m)) {
        AdminController::saveBlog((int) $m[1]);
    }
    if ($method === 'DELETE' && preg_match('#^/admin/blogs/(\d+)$#', $route, $m)) {
        AdminController::deleteBlog((int) $m[1]);
    }

    Response::error('Endpoint not found.', 404, ['route' => $route]);
} catch (Throwable $e) {
    $debug = Env::get('APP_ENV', 'production') !== 'production';
    Response::error(
        $debug ? ('Server error: ' . $e->getMessage()) : 'An unexpected server error occurred.',
        500
    );
}
