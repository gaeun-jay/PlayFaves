<div align="center">
  <img src="./game.gif" alt="PlayFaves demo" width="600"/>
</div>

# PlayFaves

누구나 자유롭게 접근할 수 있는 웹 기반 미니게임 플랫폼입니다. 랩탑과 모바일 모두 지원하며, 스트레스 해소를 위한 게임과 풍부한 사운드 피드백을 제공합니다.

이전 프로젝트가 사회적 목적, 기술 난이도, AI 기술에 초점을 맞췄다면, 본 프로젝트는 **"제가 좋아하는"** 것들을 담았습니다. 기술의 난이도에 급급하기보다 배우고 싶었던 기술 위주로 구성하였으며, 단순 로컬 구현에 그치지 않고 **dothome을 통한 실제 웹 호스팅까지 도전**하였습니다.

<br>

## 학습 목표

- HTML / CSS / JS를 활용한 프론트엔드 구현 역량 강화
- PHP와 MySQL을 이용한 백엔드 연동 및 데이터베이스 설계 경험
- FileZilla를 통한 실서버 배포 과정 이해
- 반응형 레이아웃 구현 (랩탑 / 모바일 대응)

<br>

## 프로젝트 개요

**프로젝트 이름** : Play Fave - 좋아하는 것들을 플레이 할 수 있는 공간

**개발 기간** : 2024.09.15 ~ 2024.12.12

**개발 형태** : 개인 프로젝트 (2024년 2학기 웹 프로그래밍 수업 기말 과제)

게임 개발 과정은 다음과 같습니다.

| 작업 | 내용 |
|------|------|
| 프로토타입 설계 | 전체 페이지 구조 및 UI 기획 |
| 캐릭터 디자인 | AI 이미지 생성 도구를 활용한 캐릭터 제작 |
| DB 구현 | MySQL 스키마 설계 및 테이블 구성 |
| DB 연계 기능 구현 | PHP를 통한 로그인, 점수 저장 및 랭킹 연동 |
| 게임 기능 구현 | 연타 게임, 타이핑 게임, 스택 게임, 타자 속도 게임 |
| 배포 테스트 | FileZilla 서버 업로드 및 동작 검증 |

<br>

## 주요 기능

**메인 페이지** — 사이드 바와 버튼을 통해 각 게임 페이지로 이동할 수 있습니다.

**사이드 바** — 게임 페이지, 랭킹 페이지, 기타 페이지로 빠르게 이동할 수 있는 네비게이션을 제공합니다.

**게임 목록** — 연타 게임 / 타이핑 속도 게임 / 스택 게임 / 타자 게임 총 4가지 미니게임을 제공합니다.

**랭킹 시스템** — 로그인 후 점수가 DB에 저장되며, 랭킹 페이지에서 순위를 확인할 수 있습니다.

**사운드 피드백** — 게임 진행 중 배경음악, 효과음(great / boom / finish / game-over)이 재생됩니다.

**반응형 지원** — 랩탑과 모바일 환경 모두에서 사용할 수 있습니다.

<br>

## 기술 스택

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

| 구분 | 기술 |
|------|------|
| Frontend | HTML, CSS, JavaScript, AI Image Generator |
| Backend | PHP, MySQL |
| 배포 도구 | FileZilla |

<br>

## 아쉬운 점

- 프로젝트 목적이 스트레스 타파를 위한 미니 게임 제작이 목적인 만큼 완벽하게 개발 하여 배포하고 싶은 마음이 컸습니다. 하지만 프로젝트 과정에서 별 배경 레이아웃 오류 및 DB 연동 오류로 인해 기타 기능을 축소하여 배포를 한 점이 아쉬웠습니다. 

<br>

## 프로젝트 구조

```
WebGame/
├── main.html
├── login.html
├── login.php
├── speed.html
├── typing.html
├── click.html
├── stack.html
├── rank.html
├── get_rank.php
├── update_score.php
├── css/
│   ├── main.css
│   ├── login.css
│   ├── side.css
│   ├── speed.css
│   ├── typing.css
│   ├── click.css
│   ├── stack.css
│   ├── rank.css
│   └── star.css
├── js/
│   ├── main.js
│   ├── login.js
│   ├── side.js
│   ├── slider.js
│   ├── speed.js
│   ├── typing.js
│   ├── click.js
│   ├── stack.js
│   └── star.js
├── img/
├── sound/
│   ├── back.mp3
│   ├── boom.mp3
│   ├── great.mp3
│   ├── finish.mp3
│   └── game-over.mp3
└── game.gif
```

<br>

## 설치 및 실행

본 프로젝트는 dothome 공유 호스팅 환경에서 실행되었습니다. 동일하게 실행해보고 싶다면 아래를 참고하세요.

**1. 파일 업로드**
FileZilla로 dothome FTP 서버에 접속한 후, 프로젝트 파일 전체를 `public_html/` 디렉토리에 업로드합니다.

**2. DB 설정**
dothome에서 제공하는 phpMyAdmin으로 DB와 테이블을 생성한 후, `login.php` / `update_score.php` / `get_rank.php` 내의 접속 정보를 본인 환경에 맞게 수정합니다.

```php
$servername = "localhost";
$dbname = "jaywpb";        // 본인의 dothome DB명으로 변경
$username = "사용자명";
$password = "비밀번호";
$conn = new mysqli($servername, $username, $password, $dbname);
```
