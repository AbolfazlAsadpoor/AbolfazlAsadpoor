/* Password gate + access boot sequence */
const WEBSITE_PASSWORD = "1234"; // برای تغییر رمز، همین مقدار را عوض کن.
const SESSION_KEY = "abolfazl_authenticated";

const loginScreen = document.getElementById("login-screen");
const loginCard = document.getElementById("login-card");
const loginForm = document.getElementById("login-form");
const loginFormView = loginCard;
const bootSequenceView = document.getElementById("boot-sequence-view");
const bootLog = document.getElementById("boot-log");
const bootBarFill = document.getElementById("boot-bar-fill");
const passwordInput = document.getElementById("login-password");
const errorMessage = document.getElementById("login-error");

function showPortfolio() {
  document.documentElement.classList.add("has-session");
  document.body.classList.add("authenticated");
  if (loginScreen) {
    loginScreen.classList.add("hide");
    window.setTimeout(() => { loginScreen.style.display = "none"; }, 460);
  }
}

if (sessionStorage.getItem(SESSION_KEY) === "true") {
  showPortfolio();
}

loginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (passwordInput.value === WEBSITE_PASSWORD) {
    sessionStorage.setItem(SESSION_KEY, "true");
    errorMessage.textContent = "";
    passwordInput.value = "";
    loginFormView.hidden = true;
    bootSequenceView.hidden = false;
    const steps = [
      { p: "35%", text: "Verifying Access Key..." },
      { p: "75%", text: "Loading Portfolio Interface..." },
      { p: "100%", text: "Access Granted. Welcome Abolfazl!" }
    ];
    steps.forEach((step, index) => window.setTimeout(() => {
      bootBarFill.style.width = step.p;
      bootLog.textContent = step.text;
    }, index * 280));
    window.setTimeout(showPortfolio, 950);
  } else {
    errorMessage.textContent = "رمز عبور اشتباه است! دوباره تلاش کن.";
    loginCard.classList.remove("shake");
    void loginCard.offsetWidth;
    loginCard.classList.add("shake");
    passwordInput.value = "";
    passwordInput.focus();
  }
});

document.getElementById("toggle-password")?.addEventListener("click", function () {
  const visible = passwordInput.type === "password";
  passwordInput.type = visible ? "text" : "password";
  this.textContent = visible ? "مخفی" : "نمایش";
});

document.getElementById("lock-site-btn")?.addEventListener("click", () => {
  sessionStorage.removeItem(SESSION_KEY);
  document.documentElement.classList.remove("has-session");
  document.body.classList.remove("authenticated");
  loginScreen.style.display = "grid";
  loginScreen.classList.remove("hide");
  loginFormView.hidden = false;
  bootSequenceView.hidden = true;
  bootBarFill.style.width = "0%";
  bootLog.textContent = "Verifying Access...";
  passwordInput.value = "";
  errorMessage.textContent = "";
  passwordInput.focus();
});
