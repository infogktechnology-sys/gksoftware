
<?php
require_once __DIR__ . '/config.php';

date_default_timezone_set('Asia/Kolkata');

// Check OTP verification
if (
    empty($_SESSION['otp_verified']) ||
    empty($_SESSION['otp_verified_at']) ||
    empty($_SESSION['student'])
) {
    http_response_code(403);
    exit('Please verify your mobile number first.');
}

// Check 30-minute expiry
if (time() - $_SESSION['otp_verified_at'] > 1800) {
    unset($_SESSION['otp_verified']);
    unset($_SESSION['otp_verified_at']);
    unset($_SESSION['student']);

    http_response_code(403);
    exit('Session expired. Please verify again.');
}

$student = $_SESSION['student'];

// Validate student details
if (
    empty($student['name']) ||
    empty($student['phone']) ||
    empty($student['email']) ||
    empty($student['consent']) ||
    !filter_var($student['email'], FILTER_VALIDATE_EMAIL)
) {
    http_response_code(400);
    exit('Student information is incomplete.');
}


// Allowed course files
$courseFiles = [
    'azure' => [
        'title' => 'Azure Training',
        'file' => 'Azure Training.pdf'
    ],

    'aws' => [
        'title' => 'AWS Training',
        'file' => 'Aws Training.pdf'
    ],

    'ai' => [
        'title' => 'AI Training',
        'file' => 'AI Training.pdf'
    ],

    'dsc' => [
        'title' => 'Data Science Training',
        'file' => 'Dsc Training.pdf'
    ],

    'dutch' => [
        'title' => 'Dutch Language Training',
        'file' => 'Nederlands A1_A2 Syllabus.pdf'
    ]
];


$course = $student['course'];

if (!isset($courseFiles[$course])) {
    http_response_code(404);
    exit('Course syllabus not found.');
}

$courseTitle = $courseFiles[$course]['title'];
$pdfFile = dirname(__DIR__) .
    '/private-syllabi/' . $courseFiles[$course]['file'];

if (!is_file($pdfFile) || !is_readable($pdfFile)) {
    http_response_code(404);
    exit('Course PDF not found.');
}

// Private enquiry register
$registerFile = dirname(__DIR__) .
    '/private-syllabi/gkst-course-download-leads.csv';

$downloadTime = date('Y-m-d H:i:s');

$handle = fopen($registerFile, 'a');

if (!$handle) {
    http_response_code(500);
    exit('Unable to save student enquiry. Please try again.');
}

if (!flock($handle, LOCK_EX)) {
    fclose($handle);
    http_response_code(500);
    exit('Unable to access student enquiry register.');
}

// Add headings when the register is first created
if (fstat($handle)['size'] === 0) {
    fputcsv($handle, [
        'Student Name',
        'Verified Mobile',
        'Email Address',
        'Course',
        'Download Date and Time'
    ]);
}

// Save student details
fputcsv($handle, [
    $student['name'],
    // '+91' . $student['phone'],
    "'+91" . $student['phone'],
    $student['email'],
    $courseTitle,
    $downloadTime
]);

fflush($handle);
flock($handle, LOCK_UN);
fclose($handle);

// Restrict register file permissions
@chmod($registerFile, 0600);


// Send one email notification
$to = 'gksoftwaretechnologies@gmail.com';

$subject = 'New GKST Course Syllabus Download - ' . $courseTitle;

$body =
    "A student has downloaded a GKST course syllabus.\n\n" .
    "Student Name: " . $student['name'] . "\n" .
    "Verified Mobile: +91" . $student['phone'] . "\n" .
    "Email Address: " . $student['email'] . "\n" .
    "Course: " . $courseTitle . "\n" .
    "Download Date: " . $downloadTime . "\n\n" .
    "Student has consented to be contacted by GKST.";

$headers = "Content-Type: text/plain; charset=UTF-8\r\n";

if (!mail($to, $subject, $body, $headers)) {
    error_log('GKST course download email notification failed.');
}


// Deliver PDF
header('Content-Type: application/pdf');
header(
    'Content-Disposition: attachment; filename="' .
    $courseFiles[$course]['file'] . '"'
);
header('Content-Length: ' . filesize($pdfFile));
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store, private');

readfile($pdfFile);
exit;
?>
