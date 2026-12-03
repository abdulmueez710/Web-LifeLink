document.addEventListener("DOMContentLoaded", () => {
    const roleToggles = [
        document.getElementById("roleToggleDesktop"),
        document.getElementById("roleToggleMobile")
    ].filter(Boolean);

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");

    const subscribeForm = document.getElementById("subscribeForm");
    const subscribeEmail = document.getElementById("subscribeEmail");
    const subscribeFeedback = document.getElementById("subscribeFeedback");

    const prefUrgent = document.getElementById("prefUrgent");
    const prefCamps = document.getElementById("prefCamps");
    const prefNewsletter = document.getElementById("prefNewsletter");

    const setRoleAndNavigate = (role) => {
        localStorage.setItem("lifelink_role", role);
        roleToggles.forEach((toggle) => {
            toggle.dataset.role = role;
            toggle.querySelectorAll(".role-btn").forEach((btn) => {
                const isSelected = btn.dataset.role === role;
                btn.classList.toggle("active", isSelected);
                btn.setAttribute("aria-checked", String(isSelected));
            });
        });

        setTimeout(() => {
            window.location.href = role === "recipient" ? "Recipient.html" : "Donor.html";
        }, 240);
    };

    const savedRole = localStorage.getItem("lifelink_role");
    if (savedRole === "donor" || savedRole === "recipient") {
        roleToggles.forEach((toggle) => {
            toggle.dataset.role = savedRole;
            toggle.querySelectorAll(".role-btn").forEach((btn) => {
                const isSelected = btn.dataset.role === savedRole;
                btn.classList.toggle("active", isSelected);
                btn.setAttribute("aria-checked", String(isSelected));
            });
        });
    }

    roleToggles.forEach((toggle) => {
        toggle.querySelectorAll(".role-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                setRoleAndNavigate(btn.dataset.role);
            });
        });
    });

    if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener("click", () => {
            const isHidden = mobileDrawer.hasAttribute("hidden");
            if (isHidden) {
                mobileDrawer.removeAttribute("hidden");
                mobileMenuBtn.setAttribute("aria-expanded", "true");
            } else {
                mobileDrawer.setAttribute("hidden", "");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
            }
        });
    }

    // Load & persist toggle preferences
    const savedPrefs = JSON.parse(localStorage.getItem("lifelink_prefs") || "null");
    if (savedPrefs) {
        prefUrgent.checked = Boolean(savedPrefs.urgent);
        prefCamps.checked = Boolean(savedPrefs.camps);
        prefNewsletter.checked = Boolean(savedPrefs.newsletter);
    }

    const savePrefs = () => {
        localStorage.setItem("lifelink_prefs", JSON.stringify({
            urgent: prefUrgent.checked,
            camps: prefCamps.checked,
            newsletter: prefNewsletter.checked
        }));
    };

    [prefUrgent, prefCamps, prefNewsletter].forEach((input) => {
        input.addEventListener("change", savePrefs);
    });

    // Subscribe email submit
    subscribeForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const email = subscribeEmail.value.trim();
        if (!email || !email.includes("@")) {
            subscribeFeedback.classList.add("is-error");
            subscribeFeedback.textContent = "Please enter a valid email address.";
            subscribeEmail.focus();
            return;
        }
        subscribeFeedback.classList.remove("is-error");
        subscribeFeedback.textContent = `Subscribed ${email} with your selected preferences.`;
        subscribeEmail.value = "";
    });
});
