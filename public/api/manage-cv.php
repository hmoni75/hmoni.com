<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$targets = [
    'https://qa.hmoni.com/api/cv/download',
    'https://manage.hmoni.com/api/cv/download',
];

foreach ($targets as $url) {
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 20);
    curl_setopt($ch, CURLOPT_USERAGENT, 'HMoniProxy/2.0');

    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $contentType = curl_getinfo($ch, CURLINFO_CONTENT_TYPE);
    curl_close($ch);

    if ($response !== false && $httpCode >= 200 && $httpCode < 400) {
        header("Content-Type: " . ($contentType ? $contentType : "application/pdf"));
        header("Content-Disposition: attachment; filename=\"H_Moni_CV.pdf\"");
        echo $response;
        exit();
    }
}

header("Location: /assets/cv.pdf");
exit();
