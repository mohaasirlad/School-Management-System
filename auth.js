import {
  auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "./firebase-config.js";

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const googleBtn = document.getElementById("googleLoginBtn");
const loginMsg = document.getElementById("authMessage");
const registerMsg = document.getElementById("registerMessage");

function setMessage(el, text, isError = false) {
  if (!el) return;
  el.textContent = text;
  el.style.color = isError ? "#b91c1c" : "#0f766e";
}

function friendlyAuthError(error) {
  switch (error?.code) {
    case "auth/invalid-credential":
      return "Invalid email or password. If this account does not exist, register first.";
    case "auth/user-not-found":
      return "No account found for this email. Please register first.";
    case "auth/wrong-password":
      return "Incorrect password. Please try again.";
    case "auth/email-already-in-use":
      return "This email is already registered. Please login instead.";
    case "auth/weak-password":
      return "Password is too weak. Use at least 6 characters.";
    case "auth/invalid-email":
      return "Invalid email format.";
    case "auth/popup-closed-by-user":
      return "Google sign-in was canceled.";
    case "auth/unauthorized-domain":
      return "This domain is not authorized in Firebase Authentication.";
    default:
      return error?.message || "Authentication failed.";
  }
}

function setRoleFromForm(form) {
  const role = (new FormData(form).get("role") || "admin").toString();
  window.localStorage.setItem("garsen_role", role);
  return role;
}

function redirectToDashboard() {
  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 500);
}

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = new FormData(loginForm);
    const email = (data.get("email") || "").toString().trim();
    const password = (data.get("password") || "").toString();

    if (!email || !password) {
      setMessage(loginMsg, "Please enter email and password.", true);
      return;
    }

    setRoleFromForm(loginForm);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      setMessage(loginMsg, `Signed in as ${user.email || "user"}. Redirecting...`);
      redirectToDashboard();
    } catch (error) {
      setMessage(loginMsg, `Login failed: ${friendlyAuthError(error)}`, true);
    }
  });
}

if (googleBtn) {
  googleBtn.addEventListener("click", async () => {
    if (loginForm) setRoleFromForm(loginForm);
    const provider = new GoogleAuthProvider();

    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      setMessage(loginMsg, `Google sign-in successful: ${user.email || "user"}. Redirecting...`);
      redirectToDashboard();
    } catch (error) {
      setMessage(loginMsg, `Google sign-in failed: ${friendlyAuthError(error)}`, true);
    }
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = new FormData(registerForm);
    const email = (data.get("email") || "").toString().trim();
    const password = (data.get("password") || "").toString();
    const confirmPassword = (data.get("confirmPassword") || "").toString();

    if (!email || !password || !confirmPassword) {
      setMessage(registerMsg, "Please fill all required fields.", true);
      return;
    }

    if (password !== confirmPassword) {
      setMessage(registerMsg, "Passwords do not match.", true);
      return;
    }

    setRoleFromForm(registerForm);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      setMessage(registerMsg, `Account created for ${user.email || "user"}. Redirecting...`);
      redirectToDashboard();
    } catch (error) {
      setMessage(registerMsg, `Registration failed: ${friendlyAuthError(error)}`, true);
    }
  });
}
