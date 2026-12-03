document.addEventListener("DOMContentLoaded", () => {
    const authToggle = document.getElementById("authToggle");
    const toggleButtons = authToggle.querySelectorAll(".toggle-btn");
    const signUpForm = document.getElementById("signUpForm");
    const firstNameInput = document.getElementById("firstName");
    const lastNameInput = document.getElementById("lastName");
    const emailInput = document.getElementById("email");
    const countryCodeSelect = document.getElementById("countryCode");
    const phoneInput = document.getElementById("phone");
    const googleSignUpBtn = document.getElementById("googleSignUpBtn");
    const appleSignUpBtn = document.getElementById("appleSignUpBtn");
    const termsLink = document.getElementById("termsLink");

    // Animate cylindrical slider before navigating to Sign In
    const setToggleState = (pos) => {
        authToggle.dataset.active = pos;
        toggleButtons.forEach((btn) => {
            const isTarget = btn.dataset.pos === pos;
            btn.classList.toggle("active", isTarget);
            btn.setAttribute("aria-selected", String(isTarget));
        });
    };

    window.addEventListener("pageshow", () => setToggleState("signup"));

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

    const inputs = [firstNameInput, lastNameInput, emailInput, phoneInput];
    inputs.forEach((input) => {
        input.addEventListener("input", () => {
            input.classList.remove("is-error");
        });
    });

    signUpForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const firstName = firstNameInput.value.trim();
        const lastName = lastNameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();

        if (firstName || lastName) {
            localStorage.setItem("lifelink_user_name", `${firstName} ${lastName}`.trim());
        }
        if (email) {
            localStorage.setItem("lifelink_user_email", email);
        }
        if (phone) {
            localStorage.setItem("lifelink_user_phone", `${countryCodeSelect.value} ${phone}`);
        }

        window.location.href = "Home.html";
    });

    googleSignUpBtn.addEventListener("click", () => {
        console.log("Google Sign Up clicked");
    });

    appleSignUpBtn.addEventListener("click", () => {
        console.log("Apple Sign Up clicked");
    });

    termsLink.addEventListener("click", (event) => {
        event.preventDefault();
        console.log("Terms & Service clicked");
    });
});
