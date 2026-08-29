import { Trophy } from "lucide-react";

export default function Leaderboard() {
  const teams = [
    {
      rank: 1,
      name: "Nova Labs",
      project: "AI Heritage Explorer",
      score: 35,
    },
    {
      rank: 2,
      name: "Pixel Pioneers",
      project: "Smart City Platform",
      score: 33,
    },
    {
      rank: 3,
      name: "CodeForge",
      project: "GreenRoute AI",
      score: 31,
    },
    {
      rank: 4,
      name: "ByteForce",
      project: "EduAssist",
      score: 29,
    },
    {
      rank: 5,
      name: "Tech Titans",
      project: "HealthConnect",
      score: 27,
    },
  ];

  return (
    <div className="page-container">

      <div className="page-heading">

        <div>
          <p className="eyebrow">
            LIVE RESULTS
          </p>

          <h2>
            Leaderboard
          </h2>

          <p className="welcome-description">
            Real-time rankings based on judge evaluations.
          </p>
        </div>

        <div className="live-status">
          <span className="live-dot" />
          LIVE
        </div>

      </div>

      <div className="panel leaderboard-card">

        <div className="leaderboard-header">
          <div>
            <h3>
              Current Rankings
            </h3>

            <p>
              Scores update as judges submit evaluations.
            </p>
          </div>

          <Trophy size={20} />
        </div>

        {teams.map((team) => (

          <div
            key={team.rank}
            className={`leaderboard-row ${
              team.rank === 1 ? "winner-row" : ""
            }`}
          >

            <div className="rank-number">
              #{team.rank}
            </div>

            <div className="team-rank-info">
              <strong>
                {team.name}
              </strong>

              <span>
                {team.project}
              </span>
            </div>

            <div className="team-score">
              {team.score}
              <span>/40</span>
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}