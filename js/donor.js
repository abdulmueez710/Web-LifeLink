document.addEventListener("DOMContentLoaded", () => {
    const roleToggles = [
        document.getElementById("roleToggleDesktop"),
        document.getElementById("roleToggleMobile")
    ].filter(Boolean);

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");

    const userAvatar = document.getElementById("userAvatar");
    const signedInTitle = document.getElementById("signedInTitle");
    const fullNameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");

    const bloodChips = document.querySelectorAll("#bloodGroupChips .blood-chip");
    const uploadZone = document.getElementById("uploadZone");
    const letterFileInput = document.getElementById("letterFileInput");
    const browseFilesBtn = document.getElementById("browseFilesBtn");
    const uploadTitle = document.getElementById("uploadTitle");

    const weightInput = document.getElementById("weight");
    const donorForm = document.getElementById("donorForm");
    const consentCheckbox = document.getElementById("consentCheckbox");
    const saveDraftBtn = document.getElementById("saveDraftBtn");
    const formFeedback = document.getElementById("formFeedback");

    let selectedBloodGroup = "O+";

    // Pre-fill demo account details from Sign In / Sign Up if available
    const savedName = localStorage.getItem("lifelink_user_name");
    const savedEmail = localStorage.getItem("lifelink_user_email");
    const savedPhone = localStorage.getItem("lifelink_user_phone");

    if (savedName) {
        fullNameInput.value = savedName;
        signedInTitle.textContent = `Signed in as ${savedName}`;
        const initials = savedName
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0].toUpperCase())
            .join("");
        if (initials) userAvatar.textContent = initials;
    }
    if (savedEmail) emailInput.value = savedEmail;
    if (savedPhone) phoneInput.value = savedPhone;

    // Role slider toggle (slides to Recipient and navigates)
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

        if (role === "recipient") {
            setTimeout(() => {
                window.location.href = "Recipient.html";
            }, 240);
        }
    };

    window.addEventListener("pageshow", () => {
        roleToggles.forEach((toggle) => {
            toggle.dataset.role = "donor";
        });
    });

    roleToggles.forEach((toggle) => {
        toggle.querySelectorAll(".role-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                setRoleAndNavigate(btn.dataset.role);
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
    }

    // Blood group chips
    bloodChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            selectedBloodGroup = chip.dataset.group;
            bloodChips.forEach((c) => c.classList.toggle("selected", c === chip));
        });
    });

    // File upload browse + drag & drop
    browseFilesBtn.addEventListener("click", () => {
        letterFileInput.click();
    });

    const handleFileSelection = (file) => {
        if (!file) return;
        uploadTitle.textContent = `Selected: ${file.name}`;
    };

    letterFileInput.addEventListener("change", () => {
        handleFileSelection(letterFileInput.files[0]);
    });

    ["dragenter", "dragover"].forEach((evtName) => {
        uploadZone.addEventListener(evtName, (event) => {
            event.preventDefault();
            uploadZone.classList.add("is-dragover");
        });
    });

    ["dragleave", "drop"].forEach((evtName) => {
        uploadZone.addEventListener(evtName, (event) => {
            event.preventDefault();
            uploadZone.classList.remove("is-dragover");
        });
    });

    uploadZone.addEventListener("drop", (event) => {
        const file = event.dataTransfer.files[0];
        handleFileSelection(file);
    });

    // Save draft
    saveDraftBtn.addEventListener("click", () => {
        formFeedback.classList.remove("is-error");
        formFeedback.textContent = `Draft saved for ${fullNameInput.value || "your profile"} (${selectedBloodGroup}).`;
    });

    // Submit form
    donorForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const weightVal = Number(weightInput.value);
        if (weightInput.value.trim() === "" || Number.isNaN(weightVal) || weightVal < 50 || weightVal > 250) {
            formFeedback.classList.add("is-error");
            formFeedback.textContent = "Weight must be between 50 and 250 kg.";
            weightInput.focus();
            return;
        }
        if (!consentCheckbox.checked) {
            formFeedback.classList.add("is-error");
            formFeedback.textContent = "Please confirm the accuracy and hospital verification consent checkbox.";
            return;
        }
        formFeedback.classList.remove("is-error");
        formFeedback.textContent = `Verification request submitted for ${selectedBloodGroup} donor profile (demo).`;
    });
});
