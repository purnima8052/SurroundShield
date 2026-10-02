import { useState } from "react";

function Settings() {

  const [audio, setAudio] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="page">

      <div className="page-heading">

        <div>

          <p className="eyebrow">
            SYSTEM CONFIGURATION
          </p>

          <h2>Settings</h2>

          <p>
            Configure monitoring and alert preferences.
          </p>

        </div>

      </div>


      <div className="glass-card settings-card">

        <div className="setting-row">

          <div>
            <strong>Audio Alerts</strong>
            <span>
              Enable warning sounds for higher-risk events.
            </span>
          </div>

          <label className="switch">

            <input
              type="checkbox"
              checked={audio}
              onChange={() => setAudio(!audio)}
            />

            <span></span>

          </label>

        </div>


        <div className="setting-row">

          <div>
            <strong>System Notifications</strong>

            <span>
              Show visual safety notifications.
            </span>

          </div>

          <label className="switch">

            <input
              type="checkbox"
              checked={notifications}
              onChange={() =>
                setNotifications(!notifications)
              }
            />

            <span></span>

          </label>

        </div>


        <div className="setting-row">

          <div>

            <strong>Risk Mode</strong>

            <span>
              Current qualitative risk states.
            </span>

          </div>

          <select>

            <option>Safe / Caution / Warning / Critical</option>

          </select>

        </div>

      </div>

    </div>
  );
}

export default Settings;