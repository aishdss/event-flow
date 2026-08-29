# EventFlow

### AI-Powered Hackathon Event Operations Platform

EventFlow is a centralized event management platform designed to help organizers, participants, judges, and volunteers manage a hackathon from registration to final results.

## 🚀 What is EventFlow?

Managing a hackathon involves multiple stakeholders, scattered workflows, and time-sensitive coordination.

EventFlow brings these workflows into one platform with **role-specific dashboards** and an **AI-powered intelligence layer**.

### 👥 Four Role-Based Experiences

**Organizer**

* Real-time event command center
* Participant and team management
* Check-in monitoring
* Judging progress
* Live leaderboard
* AI-generated announcements and event insights

**Participant**

* Event registration
* Personal event dashboard
* AI-powered teammate matching
* Team management
* Project submission
* Live leaderboard and announcements

**Judge**

* Assigned team overview
* Evaluation rubric
* Score submission
* Judging progress
* Live leaderboard

**Volunteer**

* QR-based participant check-in
* Live attendance monitoring
* Event issue management
* Announcements

## 🤖 AI Features

EventFlow uses **Google Gemini** as its AI intelligence layer.

### Gemini Announcement Generator

Organizers can generate event announcements using natural-language prompts instead of manually writing every update.

### Intelligent Teammate Matching

Gemini can be used to match participants based on:

* Skills
* Interests
* Project requirements
* Complementary team roles

This helps participants form stronger and more balanced teams.

## ✨ Key Features

* Role-based dashboards
* Live event status
* Participant registration
* Team management
* AI teammate matching
* QR check-in workflow
* Judge evaluation system
* Live leaderboard
* AI announcement generation
* Event operations monitoring

## 🛠️ Tech Stack

* **Frontend:** React
* **Build Tool:** Vite
* **Language:** JavaScript
* **Styling:** CSS
* **Icons:** Lucide React
* **AI:** Google Gemini
* **Version Control:** Git & GitHub

## 📁 Project Structure

```text
src/
├── components/
│   ├── Sidebar.jsx
│   └── Topbar.jsx
│
├── pages/
│   ├── OrganizerDashboard.jsx
│   ├── Participants.jsx
│   ├── CheckIn.jsx
│   ├── Teams.jsx
│   ├── Judging.jsx
│   ├── Leaderboard.jsx
│   ├── Announcements.jsx
│   └── Submission.jsx
│
├── App.jsx
├── App.css
└── index.css
```

## 🎯 Vision

EventFlow aims to make hackathon operations simpler, faster, and more intelligent by connecting every stakeholder through one event operations platform.

Instead of switching between registration tools, spreadsheets, messaging platforms, judging systems, and attendance trackers, organizers can manage the complete event lifecycle through one interface.

## 🔮 Future Improvements

* Real authentication and role-based access control
* Firebase/Supabase backend
* Real-time database synchronization
* Production QR scanner
* Advanced Gemini-based team optimization
* Automated judge-team allocation
* Push notifications
* Analytics and event performance reports
* Multi-event organizer support

## 🏆 Built for PromptWars

EventFlow was developed as a hackathon project demonstrating how AI can be integrated into practical event operations and coordination.
