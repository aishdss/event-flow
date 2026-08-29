import { useState } from "react";
import {
  Users,
  Sparkles,
  UserPlus,
  CheckCircle2,
  Brain,
} from "lucide-react";

const initialTeams = [
  {
    name: "Team Nova",
    members: ["Aarav Sharma", "Kabir Singh"],
    need: "UI/UX Designer",
  },
  {
    name: "CodeForge",
    members: ["Arjun Rao", "Meera Nair"],
    need: "AI/ML Engineer",
  },
  {
    name: "Pixel Minds",
    members: ["Riya Patel"],
    need: "Backend Developer",
  },
];

const recommendations = [
  {
    name: "Ananya Iyer",
    skill: "UI/UX",
    interests: "Design · Accessibility",
    match: 96,
  },
  {
    name: "Dev Malhotra",
    skill: "Backend",
    interests: "APIs · Cloud",
    match: 91,
  },
  {
    name: "Sneha Rao",
    skill: "AI/ML",
    interests: "Computer Vision · Python",
    match: 88,
  },
];

export default function Teams() {
  const [teams, setTeams] = useState(initialTeams);
  const [selectedTeam, setSelectedTeam] = useState(0);
  const [joined, setJoined] = useState(false);

  const team = teams[selectedTeam];

  const addMember = (person) => {
    setTeams((current) =>
      current.map((t, index) =>
        index === selectedTeam
          ? {
              ...t,
              members: [...t.members, person.name],
            }
          : t
      )
    );

    setJoined(true);
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <p className="eyebrow">TEAM MANAGEMENT</p>
          <h2>Teams & Matchmaking</h2>
          <p className="welcome-description">
            Build balanced teams using skill-gap based AI matching.
          </p>
        </div>

        <button className="primary-button">
          <UserPlus size={16} />
          Create team
        </button>
      </div>

      <div className="teams-layout">
        <div className="panel teams-panel">
          <div className="panel-header">
            <div>
              <h3>Active teams</h3>
              <p>Click a team to view its skill requirements</p>
            </div>

            <span className="panel-count">{teams.length} teams</span>
          </div>

          <div className="team-list">
            {teams.map((currentTeam, index) => (
              <button
                key={currentTeam.name}
                className={`team-card ${
                  selectedTeam === index ? "selected" : ""
                }`}
                onClick={() => {
                  setSelectedTeam(index);
                  setJoined(false);
                }}
              >
                <div className="team-card-icon">
                  <Users size={17} />
                </div>

                <div className="team-card-info">
                  <strong>{currentTeam.name}</strong>

                  <span>
                    {currentTeam.members.length} members ·{" "}
                    {currentTeam.members.join(", ")}
                  </span>
                </div>

                <div className="team-need">
                  <small>NEEDS</small>
                  <strong>{currentTeam.need}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="panel ai-match-panel">
          <div className="ai-match-header">
            <div className="ai-match-icon">
              <Sparkles size={20} />
            </div>

            <div>
              <div className="ai-label">GEMINI SMART MATCH</div>
              <h3>Best matches for {team.name}</h3>
            </div>
          </div>

          <div className="skill-gap">
            <Brain size={15} />

            <div>
              <span>IDENTIFIED SKILL GAP</span>
              <strong>{team.need}</strong>
            </div>
          </div>

          <p className="match-description">
            Gemini analyzes participant skills, interests and team
            requirements to recommend the strongest match.
          </p>

          <div className="recommendation-list">
            {recommendations.map((person) => (
              <div className="recommendation" key={person.name}>
                <div className="recommendation-avatar">
                  {person.name[0]}
                </div>

                <div className="recommendation-info">
                  <strong>{person.name}</strong>
                  <span>
                    {person.skill} · {person.interests}
                  </span>
                </div>

                <div className="match-score">
                  <strong>{person.match}%</strong>
                  <span>match</span>
                </div>

                <button
                  className="match-button"
                  onClick={() => addMember(person)}
                  disabled={joined || team.members.includes(person.name)}
                >
                  {joined || team.members.includes(person.name) ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <UserPlus size={14} />
                  )}
                </button>
              </div>
            ))}
          </div>

          {joined && (
            <div className="match-success">
              <CheckCircle2 size={15} />
              Participant added to {team.name}. Team balance updated.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}