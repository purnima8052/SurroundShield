import { useState } from "react";
import {
  Upload,
  Play,
  Pause,
  Square,
  Camera,
  ShieldAlert
} from "lucide-react";

function Monitoring() {

  const [running, setRunning] = useState(false);
  const [source, setSource] = useState("camera");

  return (
    <div className="page">

      <div className="page-heading">

        <div>

          <p className="eyebrow">
            LIVE MONITORING
          </p>

          <h2>Vehicle Safety Monitor</h2>

          <p>
            Analyze camera or recorded road-scene video.
          </p>

        </div>

      </div>


      <div className="monitor-layout">

        {/* Video */}

        <div className="glass-card monitor-video">

          <div className="card-header">

            <div>
              <span className="card-label">
                VIDEO INPUT
              </span>

              <h3>
                {source === "camera"
                  ? "Camera Stream"
                  : "Uploaded Video"}
              </h3>
            </div>

            {running && (
              <span className="live-indicator">
                <span></span>
                PROCESSING
              </span>
            )}

          </div>


          <div className="video-area">

            <Camera size={50} />

            <h3>
              No active video stream
            </h3>

            <p>
              Connect camera or upload a road video
            </p>

            <button className="upload-button">
              <Upload size={18} />
              Upload Video
            </button>

          </div>


          <div className="monitor-controls">

            <button
              className="control-button primary"
              onClick={() => setRunning(!running)}
            >
              {running ? (
                <>
                  <Pause size={18} />
                  Pause
                </>
              ) : (
                <>
                  <Play size={18} />
                  Start Monitoring
                </>
              )}
            </button>

            <button
              className="control-button"
              onClick={() => setRunning(false)}
            >
              <Square size={17} />
              Stop
            </button>

          </div>

        </div>


        {/* Risk panel */}

        <div className="glass-card monitor-risk">

          <div className="card-header">

            <div>
              <span className="card-label">
                RISK ENGINE
              </span>

              <h3>Current Risk</h3>
            </div>

          </div>


          <div className="big-risk">

            <ShieldAlert size={38} />

            <strong>SAFE</strong>

            <span>
              No immediate warning
            </span>

          </div>


          <div className="risk-metric">

            <span>Nearest Object</span>
            <strong>12.4 m</strong>

          </div>

          <div className="risk-metric">

            <span>Closing Rate</span>
            <strong>2.1 m/s</strong>

          </div>

          <div className="risk-metric">

            <span>Estimated TTC</span>
            <strong>5.9 s</strong>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Monitoring;