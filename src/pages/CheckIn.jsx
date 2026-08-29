import { useState } from "react";

export default function CheckIn() {
  const [scanning, setScanning] = useState(false);
  const [checkedIn, setCheckedIn] = useState(false);

  const scanParticipant = () => {
    setScanning(true);

    setTimeout(() => {
      setScanning(false);
      setCheckedIn(true);
    }, 1000);
  };

  return (
    <div className="page-container">

      <div className="page-heading">
        <div>
          <p className="eyebrow">EVENT OPERATIONS</p>

          <h2>QR Check-in</h2>

          <p className="welcome-description">
            Quickly verify participants and update attendance.
          </p>
        </div>

        <div className="live-status">
          <span className="live-dot" />
          LIVE
        </div>
      </div>

      <div className="checkin-grid">

        <div className="panel scanner-card">

          <p className="card-label">
            EVENTFLOW ID SCANNER
          </p>

          <div className={`qr-scanner ${scanning ? "scanning" : ""}`}>
            {scanning ? "Scanning..." : "▦"}
          </div>

          <h3>
            {scanning
              ? "Verifying participant..."
              : checkedIn
              ? "Participant verified ✓"
              : "Scan participant QR"}
          </h3>

          <p>
            {checkedIn
              ? "Aishwarya Darshini · Registration confirmed"
              : "Use the participant's EventFlow ID to check them in."}
          </p>

          {!checkedIn && (
            <button
              className="dashboard-button"
              onClick={scanParticipant}
              disabled={scanning}
            >
              {scanning ? "Scanning..." : "Start Scanner"}
            </button>
          )}

          {checkedIn && (
            <div className="checkin-success">
              ✓ Check-in successful
            </div>
          )}

        </div>

        <div className="panel attendance-card">

          <div className="panel-header">
            <div>
              <h3>Live Attendance</h3>
              <p>Today's event participation</p>
            </div>
          </div>

          <div className="attendance-number">
            1,084
            <span>/ 1,284</span>
          </div>

          <p className="attendance-percent">
            84.4% checked in
          </p>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: "84.4%" }}
            />
          </div>

          <div className="recent-checkins">

            <p className="card-label">
              RECENT CHECK-INS
            </p>

            <div className="checkin-person">
              <span>✓</span>
              <div>
                <strong>Aishwarya Darshini</strong>
                <small>Just now</small>
              </div>
            </div>

            <div className="checkin-person">
              <span>✓</span>
              <div>
                <strong>Team Nova</strong>
                <small>2 min ago</small>
              </div>
            </div>

            <div className="checkin-person">
              <span>✓</span>
              <div>
                <strong>CodeForge</strong>
                <small>4 min ago</small>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}