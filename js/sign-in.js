document.addEventListener("DOMContentLoaded", () => {
    const authToggle = document.getElementById("authToggle");
    const toggleButtons = authToggle.querySelectorAll(".toggle-btn");
    const signInForm = document.getElementById("signInForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const forgotPasswordBtn = document.getElementById("forgotPasswordBtn");
    const googleSignInBtn = document.getElementById("googleSignInBtn");
    const appleSignInBtn = document.getElementById("appleSignInBtn");
    const footerSignUpLink = document.getElementById("footerSignUpLink");

    // Animate cylindrical slider before navigating to Sign Up
    const setToggleState = (pos) => {
        authToggle.dataset.active = pos;
        toggleButtons.forEach((btn) => {
            const isTarget = btn.dataset.pos === pos;
            btn.classList.toggle("active", isTarget);
            btn.setAttribute("aria-selected", String(isTarget));
        });
    };

    window.addEventListener("pageshow", () => setToggleState("signin"));

    const slideAndNavigate = (pos, targetUrl) => {
        if (authToggle.dataset.active === pos) return;
        setToggleState(pos);

        setTimeout(() => {
            window.location.href = targetUrl;
        }, 250);
    };

    toggleButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            slideAndNavigate(btn.dataset.pos, btn.dataset.target);
        });
    });

    footerSignUpLink.addEventListener("click", (event) => {
        event.preventDefault();
        slideAndNavigate("signup", "Sign Up.html");
    });

    [emailInput, passwordInput].forEach((input) => {
        input.addEventListener("input", () => {
            input.classList.remove("is-error");
        });
    });

    signInForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const email = emailInput.value.trim();
        if (email) {
            localStorage.setItem("lifelink_user_email", email);
        }
        window.location.href = "Home.html";
    });

    forgotPasswordBtn.addEventListener("click", (event) => {
        event.preventDefault();
        console.log("Forgot password clicked");
    });

    googleSignInBtn.addEventListener("click", () => {
        console.log("Google Sign In clicked");
    });

    appleSignInBtn.addEventListener("click", () => {
        console.log("Apple Sign In clicked");
    });
});
