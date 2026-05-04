<?php
// DB 연결 정보
$servername = "localhost";
$username = "jaywpb";
$password = "rnltnsdl0220!"; // MySQL 비밀번호 입력
$dbname = "jaywpb"; // 데이터베이스 이름 입력

// 사용자 입력 데이터 받기
$user_nickname = $_POST['nickname'];
$user_password = $_POST['password'];

// 데이터베이스 연결
$conn = new mysqli($servername, $username, $password, $dbname);

// 연결 확인
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// 데이터베이스에서 닉네임과 비밀번호 확인
$stmt = $conn->prepare("SELECT * FROM login WHERE name = ? AND pw = ?");
$stmt->bind_param("ss", $user_nickname, $user_password);
$stmt->execute();
$result = $stmt->get_result();

// 데이터가 존재하면 main.html로 이동
if ($result->num_rows > 0) {
    header("Location: main.html");
    exit();
} else {
    // 데이터가 없으면 새로 추가
    $stmt = $conn->prepare("INSERT INTO login (name, pw) VALUES (?, ?)");
    $stmt->bind_param("ss", $user_nickname, $user_password);

    if ($stmt->execute()) {
        // 새로 추가한 후 main.html로 이동
        header("Location: main.html");
        exit();
    } else {
        echo "Error: " . $stmt->error;
    }
}

// 연결 종료
$stmt->close();
$conn->close();
?>
