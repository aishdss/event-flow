import {
  Users,
  UserCheck,
  UsersRound,
  Scale,
  Upload,
  AlertTriangle,
  Activity,
  Sparkles,
} from "lucide-react";

const stats = [
  ["Participants", "1,284", "+12 today", Users],
  ["Checked In", "1,083", "84.3%", UserCheck],
  ["Teams Formed", "156", "78% complete", UsersRound],
  ["Judging", "67%", "3 judges pending", Scale],
];

const activities = [
  "Team Nova checked in",
  "Judge #08 submitted an evaluation",
  "Team CodeForge submitted project",
  "7 teams have pending submissions",
  "New team formed: ByteForce",
];

export default function OrganizerDashboard() {
  return (
    <div className="page-container">

      <div className="page-heading">
        <div>
          <p className="eyebrow">ORGANIZER COMMAND CENTER</p>
          <h2>Event Overview</h2>
          <p className="welcome-description">
            Real-time visibility across the entire event.
          </p>
        </div>

        <div className="live-status">
          <span className="live-dot"></span>
          LIVE
        </div>
      </div>

      {/* STAT CARDS */}

      <div className="stats-grid">
        {stats.map(([label, value, change, Icon]) => (
          <div className="stat-card" key={label}>
            <div className="stat-icon">
              <Icon size={17} />
            </div>

            <p className="stat-label">{label}</p>

            <h3 className="stat-value">{value}</h3>

            <span className="stat-change">{change}</span>
          </div>
        ))}
      </div>

      {/* TWO COLUMNS */}

      <div className="dashboard-two-column">

        {/* EVENT PROGRESS */}

        <div className="panel dashboard-panel">
          <div className="panel-header">
            <div>
              <h3>Event Progress</h3>
              <p>Lifecycle status</p>
            </div>

            <Activity size={17} />
          </div>

          <Progress label="Registration" value={100} />
          <Progress label="Check-in" value={84} />
          <Progress label="Team Formation" value={78} />
          <Progress label="Submission" value={72} />
          <Progress label="Judging" value={67} />
        </div>

        {/* GEMINI */}

        <div className="panel gemini-panel">

          <div className="gemini-title">
            <div className="gemini-icon">
              <Sparkles size={18} />
            </div>

            <div>
              <small>EVENTFLOW AI</small>
              <h3>Smart Event Insight</h3>
            </div>
          </div>

          <p>
            Gemini detected <b>7 teams</b> with pending submissions
            and <b>3 judges</b> who haven't completed their evaluations.
          </p>

          <button
  className="dashboard-button"
  onClick={() =>
    alert(
      "Gemini Recommendations:\n\n" +
      "1. Remind 7 teams to submit before the deadline.\n" +
      "2. Notify 3 pending judges to complete evaluations.\n" +
      "3. Prioritize teams with incomplete submissions.\n" +
      "4. Send a final judging reminder 15 minutes before the deadline."
    )
  }
>
  View AI Recommendations
</button>

        </div>

      </div>

      {/* LIVE ACTIVITY */}

      <div className="panel dashboard-panel">

        <div className="panel-header">
          <div>
            <h3>Live Activity</h3>
            <p>Latest event updates</p>
          </div>

          <span className="activity-live">
            <span className="live-dot"></span>
            Updating
          </span>
        </div>

        <div className="activity-list">

          {activities.map((activity, index) => (
            <div className="activity-item" key={index}>

              <span className="activity-dot"></span>

              <span>{activity}</span>

              <small>
                {index === 0
                  ? "Just now"
                  : `${index * 3 + 2} min ago`}
              </small>

            </div>
          ))}

        </div>

      </div>

      {/* ATTENTION */}

      <div className="dashboard-two-column">

        <div className="panel dashboard-panel">

          <div className="panel-header">
            <div>
              <h3>Attention Required</h3>
              <p>Issues needing organizer action</p>
            </div>

            <AlertTriangle size={17} />
          </div>

          <div className="attention-item">
            <Upload size={16} />
            <div>
              <b>7 teams haven't submitted</b>
              <small>Deadline approaching</small>
            </div>
          </div>

          <div className="attention-item">
            <Scale size={16} />
            <div>
              <b>3 judges pending</b>
              <small>Evaluation progress is behind</small>
            </div>
          </div>

        </div>

        {/* HEALTH */}

        <div className="panel dashboard-panel">

          <div className="panel-header">
            <div>
              <h3>Event Health</h3>
              <p>Current operational status</p>
            </div>
          </div>

          <div className="health-number">
            92<span>/100</span>
          </div>

          <div className="health-status">
            <span className="health-dot"></span>
            Event running smoothly
          </div>

          <p className="health-description">
            Registration, check-in and team formation are operating normally.
          </p>

        </div>

      </div>

    </div>
  );
}

function Progress({ label, value }) {
  return (
    <div className="progress-item">

      <div className="progress-label">
        <span>{label}</span>
        <b>{value}%</b>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${value}%` }}
        ></div>
      </div>

    </div>
  );
}