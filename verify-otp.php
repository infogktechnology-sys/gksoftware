
<?php
require_once __DIR__ . '/config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method'
    ]);
    exit;
}

// Receive student details and MSG91 token
$input = json_decode(file_get_contents('php://input'), true);

if (!is_array($input)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request data'
    ]);
    exit;
}

$accessToken = trim($input['accessToken'] ?? '');
$name = trim($input['name'] ?? '');
$phone = trim($input['phone'] ?? '');
$email = trim($input['email'] ?? '');
$course = trim($input['course'] ?? '');
$consent = $input['consent'] ?? false;

// Validate student information
if (
    $accessToken === '' ||
    $name === '' ||
    !preg_match('/^[0-9]{10}$/', $phone) ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    !preg_match('/^[a-zA-Z0-9_-]{1,50}$/', $course) ||
    $consent !== true
) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Please check your details and consent.'
    ]);
    exit;
}

// Verify OTP with MSG91
$requestData = [
    'authkey' => MSG91_AUTHKEY,
    'access-token' => $accessToken
];

$ch = curl_init(
    'https://control.msg91.com/api/v5/widget/verifyAccessToken'
);

curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($requestData),
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Accept: application/json'
    ],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 20
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($response === false) {
    http_response_code(502);
    echo json_encode([
        'success' => false,
        'message' => 'MSG91 connection failed'
    ]);
    exit;
}

$result = json_decode($response, true);

if (
    $httpCode === 200 &&
    is_array($result) &&
    ($result['type'] ?? '') === 'success'
) {
   
   // Confirm that MSG91 verified the submitted mobile number
$verifiedIdentifier = preg_replace(
    '/\D+/',
    '',
    (string)($result['message'] ?? '')
);

$submittedPhone = '91' . $phone;

if ($verifiedIdentifier !== $submittedPhone) {
    http_response_code(401);
    echo json_encode([
        'success' => false,
        'message' => 'Verified mobile number does not match.'
    ]);
    exit;
}
   
    session_regenerate_id(true);

    $_SESSION['otp_verified'] = true;
    $_SESSION['otp_verified_at'] = time();

    // Save student enquiry details in the session
    $_SESSION['student'] = [
        'name' => $name,
        'phone' => $phone,
        'email' => $email,
        'course' => $course,
        'consent' => true
    ];

    echo json_encode([
        'success' => true,
        'message' => 'OTP verified successfully by GKST server!'
    ]);
    exit;
}

http_response_code(401);

echo json_encode([
    'success' => false,
    'message' => 'OTP verification failed'
]);

exit;
?>
