document.addEventListener("DOMContentLoaded", () => {
    const roleToggles = [
        document.getElementById("roleToggleDesktop"),
        document.getElementById("roleToggleMobile")
    ].filter(Boolean);

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");

    const bloodChipsContainer = document.getElementById("bloodGroupChips");
    const bloodChips = bloodChipsContainer.querySelectorAll(".blood-chip");
    const donorSearchForm = document.getElementById("donorSearchForm");
    const cityInput = document.getElementById("cityInput");
    const searchFeedback = document.getElementById("searchFeedback");

    const subscribeForm = document.getElementById("subscribeForm");
    const subscribeEmail = document.getElementById("subscribeEmail");
    const subscribeFeedback = document.getElementById("subscribeFeedback");

    const becomeDonorBtn = document.getElementById("becomeDonorBtn");
    const requestBloodHeroBtn = document.getElementById("requestBloodHeroBtn");
    const registerDonorBtn = document.getElementById("registerDonorBtn");
    const requestBloodCardBtn = document.getElementById("requestBloodCardBtn");

    let selectedBloodGroup = "O+";

    // Sync Donor / Recipient slider across Desktop & Mobile toggles
    const setRole = (role) => {
        localStorage.setItem("lifelink_role", role);
        roleToggles.forEach((toggle) => {
            toggle.dataset.role = role;
            toggle.querySelectorAll(".role-btn").forEach((btn) => {
                const isSelected = btn.dataset.role === role;
                btn.classList.toggle("active", isSelected);
                btn.setAttribute("aria-checked", String(isSelected));
            });
        });
    };

    const savedRole = localStorage.getItem("lifelink_role");
    if (savedRole === "donor" || savedRole === "recipient") {
        setRole(savedRole);
    }

    roleToggles.forEach((toggle) => {
        toggle.querySelectorAll(".role-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const role = btn.dataset.role;
                setRole(role);
                setTimeout(() => {
                    window.location.href = role === "recipient" ? "Recipient.html" : "Donor.html";
                }, 240);
            });
        });
    });

    // Mobile drawer menu toggle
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

        mobileDrawer.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                mobileDrawer.setAttribute("hidden", "");
                mobileMenuBtn.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Blood Group Chips selection
    bloodChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            selectedBloodGroup = chip.dataset.group;
            bloodChips.forEach((c) => c.classList.toggle("selected", c === chip));
            searchFeedback.textContent = "";
        });
    });

    // Search donors form demo interaction
    donorSearchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const city = cityInput.value.trim() || "your area";
        searchFeedback.textContent = `Showing verified ${selectedBloodGroup} donors near ${city} (demo).`;
    });

    // Role CTA button interactions
    [becomeDonorBtn, registerDonorBtn].forEach((btn) => {
        if (!btn) return;
        btn.addEventListener("click", () => {
            setRole("donor");
            window.location.href = "Donor.html";
        });
    });

    [requestBloodHeroBtn, requestBloodCardBtn].forEach((btn) => {
        if (!btn) return;
        btn.addEventListener("click", () => {
            setRole("recipient");
            window.location.href = "Recipient.html";
        });
    });

    // Subscribe form demo interaction
    subscribeForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const email = subscribeEmail.value.trim();
        if (!email || !email.includes("@")) {
            subscribeFeedback.textContent = "Please enter a valid email address.";
            subscribeEmail.focus();
            return;
        }
        subscribeFeedback.textContent = `Subscribed ${email} for urgent LifeLink alerts.`;
        subscribeEmail.value = "";
    });
});
