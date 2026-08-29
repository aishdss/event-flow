import { useState } from "react";
import { Sparkles } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Submission from "./pages/Submission";
import OrganizerDashboard from "./pages/OrganizerDashboard";
import Participants from "./pages/Participants";
import CheckIn from "./pages/CheckIn";
import Teams from "./pages/Teams";
import Judging from "./pages/Judging";
import Leaderboard from "./pages/Leaderboard";
import Announcements from "./pages/Announcements";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [role, setRole] = useState("Organizer");

  const changeRole = (newRole) => {
    setRole(newRole);

    // Set the appropriate starting page
    if (newRole === "Organizer") {
      setActivePage("Overview");
    }

    if (newRole === "Participant") {
      setActivePage("Participant Dashboard");
    }

    if (newRole === "Judge") {
      setActivePage("Judge Dashboard");
    }

    if (newRole === "Volunteer") {
      setActivePage("Volunteer Dashboard");
    }
  };

  const renderPage = () => {
    /* ORGANIZER */

    if (role === "Organizer") {
      switch (activePage) {
        case "Participants":
          return <Participants />;

        case "Check-in":
          return <CheckIn />;

        case "Teams":
          return <Teams />;

        case "Judging":
          return <Judging />;

        case "Leaderboard":
          return <Leaderboard />;

        case "Announcements":
          return <Announcements />;

        default:
          return <OrganizerDashboard />;
      }
    }

    /* PARTICIPANT */

    if (role === "Participant") {
  switch (activePage) {

    case "Register":
      return <ParticipantRegister />;

    case "Find Teammates":
      return <FindTeammates />;

    case "My Team":
      return (
        <div className="page-container">
          <div className="page-heading">
            <div>
              <p className="eyebrow">PARTICIPANT PORTAL</p>
              <h2>My Team</h2>
              <p className="welcome-description">
                Manage your team and collaborate with your teammates.
              </p>
            </div>
          </div>

          <div className="panel dashboard-panel">
            <h3>Nova Labs</h3>
            <p>AI Heritage Explorer</p>

            <div className="attention-item">
              <div>
                <b>Aishwarya</b>
                <small>Team Lead · AI & Development</small>
              </div>
            </div>

            <div className="attention-item">
              <div>
                <b>Priya Sharma</b>
                <small>UI/UX Designer</small>
              </div>
            </div>

            <div className="attention-item">
              <div>
                <b>Rahul Mehta</b>
                <small>Backend Developer</small>
              </div>
            </div>

            <div className="attention-item">
              <div>
                <b>Arjun Rao</b>
                <small>Research & Presentation</small>
              </div>
            </div>
          </div>
        </div>
      );

    case "Submission":
      return <Submission />;

    case "Leaderboard":
      return <Leaderboard />;

    case "Announcements":
      return <Announcements />;

    default:
      return <ParticipantDashboard />;
  }
}
    /* JUDGE */

    if (role === "Judge") {
  switch (activePage) {

    case "Evaluate":
      return <Judging />;

    case "Judging":
      return <Judging />;

    case "Leaderboard":
      return <Leaderboard />;

    case "Announcements":
      return <Announcements />;

    default:
      return <JudgeDashboard />;
  }
}

    /* VOLUNTEER */

    if (role === "Volunteer") {
  switch (activePage) {
    case "Check-in":
      return <CheckIn />;

    case "Issues":
      return (
        <div className="page-container">
          <div className="page-heading">
            <div>
              <p className="eyebrow">EVENT OPERATIONS</p>
              <h2>Issues & Assistance</h2>
              <p className="welcome-description">
                Track issues reported during the event.
              </p>
            </div>
          </div>

          <div className="panel dashboard-panel">
            <div className="attention-item">
              <div>
                <b>Team Pixel Pioneers</b>
                <small>Needs help finding presentation room</small>
              </div>
              <button
                className="dashboard-button"
                onClick={() => alert("Issue marked as resolved")}
              >
                Resolve
              </button>
            </div>

            <div className="attention-item">
              <div>
                <b>Participant #1042</b>
                <small>Registration assistance required</small>
              </div>
              <button
                className="dashboard-button"
                onClick={() => alert("Issue assigned")}
              >
                Assist
              </button>
            </div>
          </div>
        </div>
      );

    case "Announcements":
      return <Announcements />;

    default:
      return <VolunteerDashboard />;
  }
}

    return <OrganizerDashboard />;
  };

  return (
    <div className="app-shell">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        role={role}
      />

      <main className="main-content">

        <Topbar
          activePage={activePage}
          onMenuClick={() => {}}
        />

        {/* ROLE SWITCHER */}

        <div className="role-switcher">

          <span className="role-label">
            VIEW AS
          </span>

          <select
            value={role}
            onChange={(e) => changeRole(e.target.value)}
          >
            <option>Organizer</option>
            <option>Participant</option>
            <option>Judge</option>
            <option>Volunteer</option>
          </select>

        </div>

        <div className="content">
          {renderPage()}
        </div>

      </main>

    </div>
  );
}

/* PARTICIPANT DASHBOARD */

function ParticipantDashboard() {
  return (
    <div className="page-container">

      <div className="page-heading">

        <div>
          <p className="eyebrow">
            PARTICIPANT PORTAL
          </p>

          <h2>
            My Event
          </h2>

          <p className="welcome-description">
            Everything you need for TechNova 2026.
          </p>
        </div>

        <div className="live-status">
          <span className="live-dot" />
          EVENT LIVE
        </div>

      </div>

      <div className="participant-grid">

        <div className="panel participant-card">

          <span className="card-label">
            CHECK-IN
          </span>

          <h3>✓ Checked In</h3>

          <p>
            09:42 AM · Main Entrance
          </p>

        </div>

        <div className="panel participant-card">

          <span className="card-label">
            MY TEAM
          </span>

          <h3>Nova Labs</h3>

          <p>
            4 / 4 members
          </p>

        </div>

        <div className="panel participant-card">

          <span className="card-label">
            SUBMISSION
          </span>

          <h3>Pending</h3>

          <p>
            Deadline: 4:30 PM
          </p>

          <button
  className="dashboard-button"
  onClick={() => alert("Open Submission from the sidebar")}
>
  Submit Project
</button>

        </div>

        <div className="panel participant-card">

          <span className="card-label">
            TEAM RANK
          </span>

          <h3>#1</h3>

          <p>
            Current leaderboard position
          </p>

        </div>

      </div>

      <div className="panel participant-announcement">

        <div className="panel-header">

          <div>
            <h3>Latest announcement</h3>

            <p>
              From EventFlow organizers
            </p>
          </div>

        </div>

        <strong>
          Judging begins in 30 minutes
        </strong>

        <p>
          Please ensure your team is at your designated station
          with all project materials ready.
        </p>

      </div>

    </div>
  );
}

/* JUDGE DASHBOARD */

function JudgeDashboard() {
  return (
    <div className="page-container">

      <div className="page-heading">

        <div>
          <p className="eyebrow">
            JUDGE PORTAL
          </p>

          <h2>
            Judging Dashboard
          </h2>

          <p className="welcome-description">
            Review assigned teams and submit evaluations.
          </p>
        </div>

        <div className="live-status">
          <span className="live-dot" />
          JUDGING LIVE
        </div>

      </div>

      <div className="stats-grid">

        <div className="stat-card">
          <p className="stat-label">
            ASSIGNED TEAMS
          </p>

          <h3 className="stat-value">
            8
          </h3>

          <span className="stat-change">
            5 evaluated
          </span>
        </div>

        <div className="stat-card">
          <p className="stat-label">
            PENDING
          </p>

          <h3 className="stat-value">
            3
          </h3>

          <span className="stat-change">
            Needs attention
          </span>
        </div>

        <div className="stat-card">
          <p className="stat-label">
            PROGRESS
          </p>

          <h3 className="stat-value">
            63%
          </h3>

          <span className="stat-change">
            5 / 8 complete
          </span>
        </div>

      </div>

      <div className="panel dashboard-panel">

        <div className="panel-header">

          <div>
            <h3>
              Assigned teams
            </h3>

            <p>
              Teams waiting for evaluation
            </p>
          </div>

        </div>

        <div className="attention-item">
          <ScaleIcon />
          <div>
            <b>Nova Labs</b>
            <small>AI Heritage Explorer · Pending</small>
          </div>

          <button
            className="dashboard-button"
            onClick={() => alert("Open judging rubric")}
          >
            Evaluate
          </button>
        </div>

        <div className="attention-item">
          <ScaleIcon />
          <div>
            <b>Pixel Pioneers</b>
            <small>Smart City Platform · Pending</small>
          </div>

          <button
            className="dashboard-button"
            onClick={() => alert("Open judging rubric")}
          >
            Evaluate
          </button>
        </div>

      </div>

    </div>
  );
}

/* VOLUNTEER DASHBOARD */

function VolunteerDashboard() {
  return (
    <div className="page-container">

      <div className="page-heading">

        <div>
          <p className="eyebrow">
            VOLUNTEER HUB
          </p>

          <h2>
            Check-in Desk
          </h2>

          <p className="welcome-description">
            Quickly manage attendance and participant assistance.
          </p>
        </div>

        <div className="live-status">
          <span className="live-dot" />
          LIVE
        </div>

      </div>

      <div className="volunteer-grid">

        <div className="panel qr-card">

          <p className="card-label">
            QUICK CHECK-IN
          </p>

          <div className="fake-qr">
            ▣
          </div>

          <h3>
            Scan participant QR
          </h3>

          <p>
            Scan the single EventFlow ID to instantly update attendance.
          </p>

          <button
            className="dashboard-button"
            onClick={() => alert("QR scanner activated")}
          >
            Start Scanner
          </button>

        </div>

        <div className="panel dashboard-panel">

          <div className="panel-header">

            <div>
              <h3>
                Today's attendance
              </h3>

              <p>
                Live check-in status
              </p>
            </div>

          </div>

          <h2>
            1,083 / 1,284
          </h2>

          <p>
            84.3% participants checked in
          </p>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: "84%" }}
            />
          </div>

        </div>

      </div>

    </div>
  );
}
function ParticipantRegister() {
  const [registered, setRegistered] = useState(false);

  if (registered) {
    return (
      <div className="page-container">
        <div className="panel dashboard-panel">
          <p className="eyebrow">REGISTRATION</p>
          <h2>You're registered! 🎉</h2>
          <p>
            Your EventFlow participant profile is ready.
          </p>

          <div className="attention-item">
            <div>
              <b>TechNova 2026</b>
              <small>Registration confirmed</small>
            </div>
            <span>✓</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PARTICIPANT PORTAL</p>
          <h2>Event Registration</h2>
          <p className="welcome-description">
            Register for TechNova 2026 and build your team.
          </p>
        </div>
      </div>

      <div className="panel dashboard-panel registration-form">
        <h3>Participant details</h3>

        <label>Name</label>
        <input placeholder="Enter your name" />

        <label>Email</label>
        <input placeholder="Enter your email" />

        <label>Skills</label>
        <input placeholder="e.g. React, Python, UI/UX" />

        <label>Interests</label>
        <input placeholder="e.g. AI, sustainability, fintech" />

        <button
          className="dashboard-button"
          onClick={() => setRegistered(true)}
        >
          Register for Event
        </button>
      </div>
    </div>
  );
}


function FindTeammates() {
  const [searching, setSearching] = useState(false);
  const [matched, setMatched] = useState(false);

  const findMatch = () => {
    setSearching(true);

    setTimeout(() => {
      setSearching(false);
      setMatched(true);
    }, 1200);
  };

  return (
    <div className="page-container">

      <div className="page-heading">
        <div>
          <p className="eyebrow">GEMINI AI</p>

          <h2>Find Your Teammate</h2>

          <p className="welcome-description">
            Gemini analyzes skills, interests and team requirements
            to find compatible teammates.
          </p>
        </div>

        <div className="live-status">
          <Sparkles size={14} />
          AI MATCHING
        </div>
      </div>

      <div className="panel dashboard-panel">

        <div className="ai-match-header">
          <Sparkles size={18} />

          <div>
            <h3>Smart Matchmaking</h3>
            <p>
              Tell Gemini what your team needs.
            </p>
          </div>
        </div>

        <label>Skills you need</label>

        <input
          className="match-input"
          placeholder="e.g. UI/UX Designer"
        />

        <label>Project interests</label>

        <input
          className="match-input"
          placeholder="e.g. AI + Education"
        />

        <button
          className="dashboard-button"
          onClick={findMatch}
          disabled={searching}
        >
          {searching
            ? "Gemini is finding matches..."
            : "✨ Find My Teammate"}
        </button>

        {matched && (
          <div className="gemini-match-result">

            <div className="match-score">
              92%
            </div>

            <div>
              <strong>Priya Sharma</strong>

              <p>
                UI/UX Designer · Figma · User Research
              </p>

              <small>
                Gemini match: Strong skill complement
              </small>
            </div>

            <button
              className="dashboard-button"
              onClick={() => alert("Team invitation sent!")}
            >
              Invite
            </button>

          </div>
        )}

      </div>

    </div>
  );
}
function ScaleIcon() {
  return (
    <div className="issue-icon">
      ⚖
    </div>
  );
}

export default App;