import {
  LayoutDashboard,
  Users,
  QrCode,
  UserRound,
  Scale,
  Trophy,
  Megaphone,
  Sparkles,
  Settings,
  LogOut,
  UserPlus,
  Search,
  ClipboardCheck,
  AlertTriangle,
  FileText,
} from "lucide-react";

export default function Sidebar({
  activePage,
  setActivePage,
  role = "Organizer",
}) {
  const navigationByRole = {
    Organizer: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "Participants", icon: Users },
      { label: "Check-in", icon: QrCode },
      { label: "Teams", icon: UserRound },
      { label: "Judging", icon: Scale },
      { label: "Leaderboard", icon: Trophy },
      { label: "Announcements", icon: Megaphone },
    ],

    Participant: [
      { label: "Participant Dashboard", icon: LayoutDashboard },
      { label: "Register", icon: UserPlus },
      { label: "Find Teammates", icon: Search },
      { label: "My Team", icon: UserRound },
      { label: "Submission", icon: FileText },
      { label: "Announcements", icon: Megaphone },
      { label: "Leaderboard", icon: Trophy },
    ],

    Judge: [
      { label: "Judge Dashboard", icon: LayoutDashboard },
      { label: "Evaluate", icon: ClipboardCheck },
      { label: "Judging", icon: Scale },
      { label: "Leaderboard", icon: Trophy },
      { label: "Announcements", icon: Megaphone },
    ],

    Volunteer: [
      { label: "Volunteer Dashboard", icon: LayoutDashboard },
      { label: "Check-in", icon: QrCode },
      { label: "Issues", icon: AlertTriangle },
      { label: "Announcements", icon: Megaphone },
    ],
  };

  const navigation = navigationByRole[role] || navigationByRole.Organizer;

  const roleNames = {
    Organizer: "Event Organizer",
    Participant: "Participant",
    Judge: "Judge",
    Volunteer: "Event Volunteer",
  };

  const roleSubtitle = {
    Organizer: "Administrator",
    Participant: "Team Member",
    Judge: "Evaluation Panel",
    Volunteer: "Operations",
  };

  return (
    <aside className="sidebar">

      {/* BRAND */}

      <div className="brand">

        <div className="brand-mark">
          <Sparkles size={19} />
        </div>

        <div>
          <div className="brand-name">
            EventFlow
          </div>

          <div className="brand-subtitle">
            EVENT OPERATIONS
          </div>
        </div>

      </div>

      {/* EVENT */}

      <div className="event-selector">

        <div className="event-avatar">
          T
        </div>

        <div className="event-info">
          <strong>
            TechNova 2026
          </strong>

          <span>
            Annual Hackathon
          </span>
        </div>

      </div>

      {/* CURRENT ROLE */}

      <div className="current-role">

        <span className="role-small-label">
          CURRENT VIEW
        </span>

        <div className="role-display">
          <div className="role-avatar">
            {role.charAt(0)}
          </div>

          <div>
            <strong>
              {role}
            </strong>

            <span>
              {roleSubtitle[role]}
            </span>
          </div>
        </div>

      </div>

      {/* NAVIGATION */}

      <div className="nav-section">

        <span className="nav-heading">
          {role === "Organizer"
            ? "EVENT MANAGEMENT"
            : role === "Participant"
            ? "MY EVENT"
            : role === "Judge"
            ? "JUDGING"
            : "OPERATIONS"}
        </span>

        {navigation.map((item) => {

          const Icon = item.icon;

          return (
            <button
              key={item.label}
              className={`nav-item ${
                activePage === item.label
                  ? "active"
                  : ""
              }`}
              onClick={() => setActivePage(item.label)}
            >
              <Icon size={18} />

              <span>
                {item.label}
              </span>
            </button>
          );

        })}

      </div>

      {/* BOTTOM */}

      <div className="sidebar-bottom">

        <div className="ai-mini-card">

          <div className="ai-mini-icon">
            <Sparkles size={15} />
          </div>

          <div>
            <strong>
              Gemini AI
            </strong>

            <span>
              {role === "Participant"
                ? "Smart teammate matching"
                : role === "Judge"
                ? "Evaluation assistance"
                : "Event intelligence active"}
            </span>
          </div>

        </div>

        <button className="sidebar-secondary">
          <Settings size={16} />
          Settings
        </button>

        <button className="sidebar-secondary">
          <LogOut size={16} />
          Sign out
        </button>

        <div className="user-profile">

          <div className="profile-avatar">
            {role === "Organizer"
              ? "AD"
              : role === "Participant"
              ? "PM"
              : role === "Judge"
              ? "J1"
              : "V1"}
          </div>

          <div className="profile-info">

            <strong>
              {roleNames[role]}
            </strong>

            <span>
              {roleSubtitle[role]}
            </span>

          </div>

        </div>

      </div>

    </aside>
  );
}