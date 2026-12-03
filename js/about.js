document.addEventListener("DOMContentLoaded", () => {
    const roleToggles = [
        document.getElementById("roleToggleDesktop"),
        document.getElementById("roleToggleMobile")
    ].filter(Boolean);

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");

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
});
