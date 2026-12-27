# LifeLink: Urgent Blood Request and Donor Matching System

A web-based platform connecting patients and verified hospitals with nearby eligible blood donors through real-time blood group matching, availability tracking, and privacy-gated contact sharing.

* **Live Site:** [https://abdulmueez710.github.io/Web-LifeLink/](https://abdulmueez710.github.io/Web-LifeLink/)
* **Document Reference:** `25F-3101`, `25F-3100` — SRS Version 1.4 (Final Validated Release)
* **Domain:** Healthcare & Emergency Blood Donation Management

---

## Problem Statement

During medical emergencies, surgical procedures, and trauma care, patients and hospitals frequently rely on manual phone calls and public social media broadcasts to locate compatible blood donors. This leads to life-threatening delays, unverified requests, repeated outreach to ineligible donors, and public exposure of personal phone numbers.

LifeLink centralizes this workflow by automating compatible donor matching, tracking real-time donor availability and medical eligibility, dispatching urgent alerts, and revealing contact details strictly after a donor explicitly accepts a request.

---

## Core Features

* **Role-Based Access Control (RBAC):** Dedicated workflows for four roles: **Patient**, **Hospital Staff**, **Donor**, and **Admin**.
* **Automated Compatibility Matching:** Matches registered donors based on ABO/Rh blood group compatibility, geographical proximity, active availability status, and donation eligibility.
* **Automatic Search Radius Expansion:** Widens the geographical search area (`maxRadiusKm`) and notifies the requester if no compatible donors are initially found nearby.
* **Privacy-Gated Contact Sharing:** Phone numbers remain encrypted and hidden until a donor explicitly clicks **Accept**, triggering mutual contact sharing via the `ContactShare` module.
* **Medical Eligibility & Cooldown Tracking:** Logs donation history and enforces a mandatory **90-day post-donation recovery waiting period** before marking a donor eligible again.
* **Real-Time Alerts:** Dispatches high-priority SMS and push notifications to matched donors within **5 seconds** of request submission.
* **Live Request Lifecycle Tracking:** Tracks requests through `Created` → `Searching` → `Donors Notified` → `Donor Accepted` → `Contact Shared` → `Closed`.
* **Hospital Verification & Moderation:** Admin portal to verify legitimate medical institutions before granting hospital privileges and block or remove abusive accounts.

---

## Non-Functional Benchmarks

| Metric | Target |
| :--- | :--- |
| **Alert Dispatch Latency** | ≤ 5 seconds |
| **Average Page Response Time** | ≤ 2 seconds |
| **Concurrent Users** | 500+ |
| **System Availability** | ≥ 99.5% (24/7) |
| **Contact Data Security** | AES-256 encryption & role-based auth |
| **Database Backups** | Automated daily backups |

---

## Documentation & Diagrams

This repository contains the complete **Software Requirements Specification (SRS v1.4)** covering:
* Inception, Problem Statement, Stakeholders & System Scope
* Functional (FR01–FR12) & Non-Functional Requirements (NFR01–NFR07)
* Quality Function Deployment (QFD) Metrics & MoSCoW Prioritization Matrix
* High-Level & Expanded Use Case Descriptions
* Class-Responsibility-Collaborator (CRC) Cards
* Negotiation & Conflict Resolution (Privacy vs. Urgent Contact Access)
* Validation Report, Change Control Process & Requirements Traceability Matrix (RTM)

All updated UML diagrams are organized in the dedicated diagrams folder inside this repository, including:
* **Use Case Diagram**
* **Activity Diagram**
* **Class Diagram**
* **Domain Model Diagram**
* **Sequence Diagram** *(if added to your folder)*

---

## Out of Scope

To keep the platform focused and lightweight, the following are excluded from the current scope:
* Physical blood collection, pathological screening, or blood bank inventory storage
* Financial transactions or paid donations (all donations are strictly voluntary)
* Emergency ambulance dispatch or GPS turn-by-turn navigation
* Internal HIS/EHR billing system integrations
* In-app audio/video calling (handled directly via shared phone details after acceptance)

---

## Author

**Abdul Mueez** — Software Engineering Student, FAST-NUCES
* **GitHub:** [@abdulmueez710](https://github.com/abdulmueez710)
