<?php
session_start();

// 클라이언트가 로그인을 했는지 확인
if (!isset($_SESSION['nickname'])) {
    http_response_code(400); // HTTP 400: Bad Request
    echo json_encode(["error" => "User not logged in"]);
    exit();
}

// JSON 입력 데이터 읽기
$raw_data = file_get_contents("php://input");
$data = json_decode($raw_data, true);

// 입력 데이터 검증
if (!$data || !isset($data['time']) || !isset($data['accuracy'])) {
    http_response_code(400); // HTTP 400: Bad Request
    echo json_encode([
        "error" => "Invalid input data",
        "received" => $raw_data, // 받은 원본 데이터를 반환해 디버깅
        "decoded" => $data // 디코딩 결과 확인
    ]);
    exit();
}

// 변수 설정
$time = intval($data['time']);
$accuracy = intval($data['accuracy']);
$user_nickname = $_SESSION['nickname'];

// 데이터베이스 연결
$servername = "localhost";
$username = "jaywpb";
$password = "rnltnsdl0220!";
$dbname = "jaywpb";

$conn = new mysqli($servername, $username, $password, $dbname);

// 연결 확인
if ($conn->connect_error) {
    http_response_code(500); // HTTP 500: Internal Server Error
    echo json_encode(["error" => "Database connection failed"]);
    exit();
}

// DB 업데이트
$stmt = $conn->prepare("UPDATE login SET time = ?, accuracy = ? WHERE name = ?");
$stmt->bind_param("iis", $time, $accuracy, $user_nickname);
if ($stmt->execute()) {
    echo json_encode(["message" => "Score updated successfully"]);
} else {
    http_response_code(500); // HTTP 500: Internal Server Error
    echo json_encode(["error" => "Failed to update score"]);
}

// 연결 종료
$stmt->close();
$conn->close();
?>
