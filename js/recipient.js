document.addEventListener("DOMContentLoaded", () => {
    const COMPAT_MAP = {
        "O-": ["O−"],
        "O+": ["O−", "O+"],
        "A-": ["O−", "A−"],
        "A+": ["O−", "O+", "A−", "A+"],
        "B-": ["B−", "O−"],
        "B+": ["O−", "O+", "B−", "B+"],
        "AB-": ["O−", "A−", "B−", "AB−"],
        "AB+": ["O−", "O+", "A−", "A+", "B−", "B+", "AB−", "AB+"]
    };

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
    const urgencyChips = document.querySelectorAll("#urgencyGroup .urgency-chip");
    const compatCardTitle = document.getElementById("compatCardTitle");
    const compatCardDesc = document.getElementById("compatCardDesc");
    const compatBoxes = document.getElementById("compatBoxes");

    const uploadZone = document.getElementById("uploadZone");
    const prescriptionInput = document.getElementById("prescriptionInput");
    const browseFilesBtn = document.getElementById("browseFilesBtn");
    const uploadTitle = document.getElementById("uploadTitle");

    const patientAgeInput = document.getElementById("patientAge");
    const unitsRequiredInput = document.getElementById("unitsRequired");
    const recipientForm = document.getElementById("recipientForm");
    const consentCheckbox = document.getElementById("consentCheckbox");
    const saveDraftBtn = document.getElementById("saveDraftBtn");
    const viewAllDonorsBtn = document.getElementById("viewAllDonorsBtn");
    const formFeedback = document.getElementById("formFeedback");

    let selectedBloodGroup = "B-";
    let selectedUrgency = "Urgent";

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

    // Role slider toggle (slides to Donor and navigates)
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

        if (role === "donor") {
            setTimeout(() => {
                window.location.href = "Donor.html";
            }, 240);
        }
    };

    window.addEventListener("pageshow", () => {
        roleToggles.forEach((toggle) => {
            toggle.dataset.role = "recipient";
        });
    });

    roleToggles.forEach((toggle) => {
        toggle.querySelectorAll(".role-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                setRoleAndNavigate(btn.dataset.role);
            });
        });
    });

    // Mobile drawer toggle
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

    // Update sidebar compatibility card when blood group changes
    const renderCompatibility = (group) => {
        const displayGroup = group.replace("-", "−");
        const allowed = COMPAT_MAP[group] || ["O−"];
        compatCardTitle.textContent = `Who can give to ${displayGroup}?`;
        compatCardDesc.textContent = `A ${displayGroup} patient can safely receive red blood cells from these groups:`;
        compatBoxes.innerHTML = allowed
            .map((item) => `<span class="compat-box">${item}</span>`)
            .join("");
    };

    bloodChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            selectedBloodGroup = chip.dataset.group;
            bloodChips.forEach((c) => c.classList.toggle("selected", c === chip));
            renderCompatibility(selectedBloodGroup);
        });
    });

    // Urgency selector
    urgencyChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            selectedUrgency = chip.dataset.urgency;
            urgencyChips.forEach((c) => c.classList.toggle("selected", c === chip));
        });
    });

    // File upload browse + drag & drop
    browseFilesBtn.addEventListener("click", () => {
        prescriptionInput.click();
    });

    const handleFileSelection = (file) => {
        if (!file) return;
        uploadTitle.textContent = `Selected: ${file.name}`;
    };

    prescriptionInput.addEventListener("change", () => {
        handleFileSelection(prescriptionInput.files[0]);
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

    viewAllDonorsBtn.addEventListener("click", () => {
        window.location.href = "Home.html#compatibility";
    });

    // Save draft
    saveDraftBtn.addEventListener("click", () => {
        formFeedback.classList.remove("is-error");
        formFeedback.textContent = `Draft saved for ${selectedBloodGroup.replace("-", "−")} request (${selectedUrgency}).`;
    });

    // Submit blood request
    recipientForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const ageVal = Number(patientAgeInput.value);
        if (patientAgeInput.value.trim() === "" || Number.isNaN(ageVal) || ageVal < 0 || ageVal > 120) {
            formFeedback.classList.add("is-error");
            formFeedback.textContent = "Patient age must be between 0 and 120.";
            patientAgeInput.focus();
            return;
        }
        const unitsVal = Number(unitsRequiredInput.value);
        if (unitsRequiredInput.value.trim() === "" || Number.isNaN(unitsVal) || unitsVal < 1 || unitsVal > 20) {
            formFeedback.classList.add("is-error");
            formFeedback.textContent = "Units required must be between 1 and 20.";
            unitsRequiredInput.focus();
            return;
        }
        if (!consentCheckbox.checked) {
            formFeedback.classList.add("is-error");
            formFeedback.textContent = "Please confirm the request is genuine before submitting.";
            return;
        }
        formFeedback.classList.remove("is-error");
        formFeedback.textContent = `${selectedUrgency} blood request for ${selectedBloodGroup.replace("-", "−")} submitted. Compatible donors notified (demo).`;
    });
});
