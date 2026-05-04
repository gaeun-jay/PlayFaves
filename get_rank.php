<?php
// DB 연결 정보
$servername = "localhost";
$username = "jaywpb";
$password = "rnltnsdl0220!";
$dbname = "jaywpb";

// 데이터베이스 연결
$conn = new mysqli($servername, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// 정확도 100%인 사용자 우선, 정확도와 time 기준으로 정렬
$sql = "SELECT name, time, accuracy 
        FROM login 
        ORDER BY accuracy DESC, time ASC";

$result = $conn->query($sql);

$rankings = [];
if ($result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $rankings[] = $row;
    }
}

$conn->close();

// JSON 형식으로 반환
header('Content-Type: application/json');
echo json_encode($rankings);
?>
