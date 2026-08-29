import { useState } from "react";

export default function Judging() {
  const [submitted, setSubmitted] = useState(false);

  const [scores, setScores] = useState({
    innovation: 9,
    technical: 9,
    impact: 8,
    ux: 9,
  });

  const total =
    Number(scores.innovation) +
    Number(scores.technical) +
    Number(scores.impact) +
    Number(scores.ux);

  const submitEvaluation = () => {
    setSubmitted(true);
  };

  return (
    <div className="page-container">

      <div className="page-heading">
        <div>
          <p className="eyebrow">JUDGE PORTAL</p>

          <h2>Evaluate Teams</h2>

          <p className="welcome-description">
            Score your assigned teams using the EventFlow judging rubric.
          </p>
        </div>

        <div className="live-status">
          <span className="live-dot" />
          JUDGING LIVE
        </div>
      </div>

      <div className="judging-layout">

        {/* TEAM */}

        <div className="panel team-info-card">

          <p className="card-label">
            CURRENT TEAM
          </p>

          <h2>
            Nova Labs
          </h2>

          <p>
            AI Heritage Explorer
          </p>

          <div className="team-tags">
            <span>Artificial Intelligence</span>
            <span>Heritage</span>
            <span>Computer Vision</span>
          </div>

          <div className="judge-progress">
            <span>
              Evaluation progress
            </span>

            <strong>
              {submitted ? "100%" : "0%"}
            </strong>
          </div>

        </div>

        {/* RUBRIC */}

        <div className="panel rubric-card">

          <div className="panel-header">
            <div>
              <h3>Evaluation Rubric</h3>

              <p>
                Rate each category from 1–10.
              </p>
            </div>

            <div className="total-score">
              {total}/40
            </div>
          </div>

          <ScoreRow
            label="Innovation"
            value={scores.innovation}
            onChange={(value) =>
              setScores({ ...scores, innovation: value })
            }
          />

          <ScoreRow
            label="Technical Implementation"
            value={scores.technical}
            onChange={(value) =>
              setScores({ ...scores, technical: value })
            }
          />

          <ScoreRow
            label="Impact"
            value={scores.impact}
            onChange={(value) =>
              setScores({ ...scores, impact: value })
            }
          />

          <ScoreRow
            label="User Experience"
            value={scores.ux}
            onChange={(value) =>
              setScores({ ...scores, ux: value })
            }
          />

          {!submitted ? (
            <button
              className="dashboard-button submit-evaluation"
              onClick={submitEvaluation}
            >
              Submit Evaluation
            </button>
          ) : (
            <div className="evaluation-success">
              ✓ Evaluation submitted successfully
            </div>
          )}

        </div>

      </div>

      {submitted && (
        <div className="panel leaderboard-update">

          <div>
            <p className="eyebrow">
              LIVE LEADERBOARD
            </p>

            <h3>
              Nova Labs moved to #1 🏆
            </h3>

            <p>
              Score submitted: <strong>{total}/40</strong>
            </p>
          </div>

          <div className="live-score">
            {total}
          </div>

        </div>
      )}

    </div>
  );
}

function ScoreRow({ label, value, onChange }) {
  return (
    <div className="score-row">

      <div>
        <strong>{label}</strong>

        <span>
          Score out of 10
        </span>
      </div>

      <select
        value={value}
        onChange={(e) =>
          onChange(Number(e.target.value))
        }
      >
        {[1,2,3,4,5,6,7,8,9,10].map((number) => (
          <option key={number} value={number}>
            {number}
          </option>
        ))}
      </select>

    </div>
  );
}