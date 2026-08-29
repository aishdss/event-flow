import { useState } from "react";
import { Search, UserPlus, Users, CheckCircle2 } from "lucide-react";

const initialParticipants = [
  { name: "Aarav Sharma", email: "aarav@example.com", skill: "AI/ML", status: "Checked in", team: "Team Nova" },
  { name: "Riya Patel", email: "riya@example.com", skill: "UI/UX", status: "Checked in", team: "Pixel Minds" },
  { name: "Arjun Rao", email: "arjun@example.com", skill: "Backend", status: "Pending", team: "CodeForge" },
  { name: "Meera Nair", email: "meera@example.com", skill: "Frontend", status: "Checked in", team: "ByteForce" },
  { name: "Kabir Singh", email: "kabir@example.com", skill: "AI/ML", status: "Pending", team: "Unassigned" },
];

export default function Participants() {
  const [participants, setParticipants] = useState(initialParticipants);
  const [search, setSearch] = useState("");

  const filtered = participants.filter((p) =>
    `${p.name} ${p.email} ${p.skill}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const checkIn = (index) => {
    setParticipants((current) =>
      current.map((p, i) =>
        i === index ? { ...p, status: "Checked in" } : p
      )
    );
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">EVENT PARTICIPANTS</p>
          <h2>Participants</h2>
          <p className="welcome-description">
            Manage registrations, attendance and team assignments.
          </p>
        </div>

        <button className="primary-button">
          <UserPlus size={16} />
          Add participant
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{participants.length}</div>
          <div className="stat-label">Total participants</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">
            {participants.filter((p) => p.status === "Checked in").length}
          </div>
          <div className="stat-label">Checked in</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">
            {participants.filter((p) => p.team !== "Unassigned").length}
          </div>
          <div className="stat-label">In teams</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">
            {participants.filter((p) => p.team === "Unassigned").length}
          </div>
          <div className="stat-label">Need matchmaking</div>
        </div>
      </div>

      <div className="panel">
        <div className="toolbar">
          <div className="search-box">
            <Search size={16} />
            <input
              placeholder="Search participants..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="participant-table">
          <div className="participant-row table-heading">
            <span>PARTICIPANT</span>
            <span>SKILL</span>
            <span>TEAM</span>
            <span>STATUS</span>
            <span>ACTION</span>
          </div>

          {filtered.map((participant, index) => (
            <div className="participant-row" key={participant.email}>
              <div>
                <strong>{participant.name}</strong>
                <span>{participant.email}</span>
              </div>

              <span className="skill-pill">{participant.skill}</span>

              <span>{participant.team}</span>

              <span className="status-pill">
                {participant.status === "Checked in" && (
                  <CheckCircle2 size={13} />
                )}
                {participant.status}
              </span>

              <button
                className="small-button"
                onClick={() => checkIn(index)}
                disabled={participant.status === "Checked in"}
              >
                {participant.status === "Checked in"
                  ? "Checked in"
                  : "Check in"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}