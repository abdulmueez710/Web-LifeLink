document.addEventListener("DOMContentLoaded", () => {
    const RECORDS = [
        { date: "02 Dec 2026", type: "Request", blood: "B−", units: 2, hospital: "Services Hospital, Lahore", status: "Pending" },
        { date: "20 Nov 2026", type: "Donation", blood: "O+", units: 1, hospital: "Shaukat Khanum Memorial Hospital", status: "Completed" },
        { date: "29 Aug 2026", type: "Donation", blood: "O+", units: 1, hospital: "Mayo Hospital, Lahore", status: "Completed" },
        { date: "14 Jun 2026", type: "Donation", blood: "O+", units: 1, hospital: "Jinnah Hospital, Lahore", status: "Cancelled" },
        { date: "02 Apr 2026", type: "Request", blood: "B−", units: 1, hospital: "Gulab Devi Hospital, Lahore", status: "Completed" },
        { date: "17 Jan 2026", type: "Donation", blood: "O+", units: 1, hospital: "Fatima Memorial Hospital, Lahore", status: "Completed" }
    ];

    const roleToggles = [
        document.getElementById("roleToggleDesktop"),
        document.getElementById("roleToggleMobile")
    ].filter(Boolean);

    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");

    const filterTabs = document.querySelectorAll("#filterTabs .filter-tab");
    const recordsCount = document.getElementById("recordsCount");
    const historyTableBody = document.getElementById("historyTableBody");
    const historyMobileCards = document.getElementById("historyMobileCards");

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

    const renderRecords = (filter) => {
        const filtered = filter === "all"
            ? RECORDS
            : RECORDS.filter((item) => item.type === filter);

        recordsCount.textContent = `Showing ${filtered.length} record${filtered.length === 1 ? "" : "s"}`;

        historyTableBody.innerHTML = filtered
            .map((item) => {
                const statusClass = `status-badge--${item.status.toLowerCase()}`;
                return `
                    <tr>
                        <td>${item.date}</td>
                        <td>${item.type}</td>
                        <td><span class="blood-pill">${item.blood}</span></td>
                        <td>${item.units}</td>
                        <td>${item.hospital}</td>
                        <td class="col-status"><span class="status-badge ${statusClass}">${item.status}</span></td>
                    </tr>
                `;
            })
            .join("");

        historyMobileCards.innerHTML = filtered
            .map((item) => {
                const statusClass = `status-badge--${item.status.toLowerCase()}`;
                const unitLabel = `${item.units} unit${item.units === 1 ? "" : "s"}`;
                return `
                    <article class="mobile-record-card">
                        <div class="mobile-record-top">
                            <span class="mobile-record-type">${item.type}</span>
                            <span class="status-badge ${statusClass}">${item.status}</span>
                        </div>
                        <p class="mobile-record-hospital">${item.hospital}</p>
                        <div class="mobile-record-meta">
                            <span class="blood-pill">${item.blood}</span>
                            <span>${unitLabel} · ${item.date}</span>
                        </div>
                    </article>
                `;
            })
            .join("");
    };

    filterTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            filterTabs.forEach((t) => {
                const isSelected = t === tab;
                t.classList.toggle("active", isSelected);
                t.setAttribute("aria-selected", String(isSelected));
            });
            renderRecords(tab.dataset.filter);
        });
    });

    renderRecords("all");
});
