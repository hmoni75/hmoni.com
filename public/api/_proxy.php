<?php
function hmoni_proxy_json($apiPath) {
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization, Accept, X-Requested-With");
    header("Content-Type: application/json; charset=utf-8");

    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit();
    }

    $qs = !empty($_SERVER['QUERY_STRING']) ? ('?' . $_SERVER['QUERY_STRING']) : '';
    $targets = [
        'https://qa.hmoni.com/api/' . ltrim($apiPath, '/') . $qs,
        'https://manage.hmoni.com/api/' . ltrim($apiPath, '/') . $qs,
    ];

    $isPost = $_SERVER['REQUEST_METHOD'] === 'POST';
    $input = $isPost ? file_get_contents('php://input') : null;
    $lastResponse = false;
    $lastCode = 502;

    foreach ($targets as $url) {
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 12);
        curl_setopt($ch, CURLOPT_USERAGENT, 'HMoniProxy/2.0');

        if ($isPost) {
            curl_setopt($ch, CURLOPT_POST, true);
            curl_setopt($ch, CURLOPT_POSTFIELDS, $input);
            curl_setopt($ch, CURLOPT_HTTPHEADER, [
                'Content-Type: application/json',
                'Accept: application/json',
                'Content-Length: ' . strlen($input),
            ]);
        }

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($response !== false && $httpCode >= 200 && $httpCode < 400) {
            http_response_code($httpCode);
            echo $response;
            return;
        }
        if ($response !== false && $httpCode >= 400 && $httpCode < 500 && $httpCode !== 404) {
            http_response_code($httpCode);
            echo $response;
            return;
        }

        $lastResponse = $response;
        $lastCode = $httpCode ?: 502;
    }

    http_response_code($lastCode >= 400 ? $lastCode : 502);
    echo $lastResponse ? $lastResponse : json_encode(["error" => "Failed to reach CMS API for " . $apiPath]);
}
