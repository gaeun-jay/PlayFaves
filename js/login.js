document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("login-form");

    if (!form) {
        console.error("Login form not found!");
        return;
    }

    form.addEventListener("submit", (event) => {
        console.log("Form submitted!");
        // 추가적인 클라이언트 검증 로직 가능
    });
});
