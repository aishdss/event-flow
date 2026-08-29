import { useState } from "react";

export default function Submission() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="page-container">

      <div className="page-heading">
        <div>
          <p className="eyebrow">PARTICIPANT PORTAL</p>
          <h2>Project Submission</h2>
          <p className="welcome-description">
            Submit your project before the deadline.
          </p>
        </div>

        <div className="live-status">
          DEADLINE 4:30 PM
        </div>
      </div>

      <div className="panel submission-card">

        {!submitted ? (
          <>
            <div className="submission-icon">
              ↑
            </div>

            <h3>Nova Labs</h3>

            <p>
              AI Heritage Explorer
            </p>

            <div className="submission-box">
              <strong>Project materials</strong>
              <span>
                Upload your GitHub repository, demo link and presentation.
              </span>
            </div>

            <input
              placeholder="GitHub repository URL"
            />

            <input
              placeholder="Live demo URL"
            />

            <textarea
              placeholder="Briefly describe your project..."
            />

            <button
              className="dashboard-button"
              onClick={() => setSubmitted(true)}
            >
              Submit Project
            </button>
          </>
        ) : (
          <div className="submission-success">

            <div className="success-check">
              ✓
            </div>

            <p className="eyebrow">
              SUBMISSION RECEIVED
            </p>

            <h2>
              Project submitted successfully!
            </h2>

            <p>
              Nova Labs · AI Heritage Explorer
            </p>

            <div className="submission-status">
              <span>GitHub repository</span>
              <strong>✓ Added</strong>
            </div>

            <div className="submission-status">
              <span>Demo link</span>
              <strong>✓ Added</strong>
            </div>

            <div className="submission-status">
              <span>Submitted at</span>
              <strong>3:48 PM</strong>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}