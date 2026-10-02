import { AlertTriangle } from "lucide-react";
import { alertData } from "../data/mockData";
import RiskBadge from "../components/RiskBadge";

function Alerts() {

  return (
    <div className="page">

      <div className="page-heading">

        <div>

          <p className="eyebrow">
            ALERT CENTER
          </p>

          <h2>Safety Alerts</h2>

          <p>
            Review recent collision-risk events.
          </p>

        </div>

      </div>


      <div className="glass-card">

        <div className="alert-list">

          {alertData.map((alert) => (

            <div
              className="alert-item"
              key={alert.id}
            >

              <div className={`alert-icon ${alert.severity.toLowerCase()}`}>
                <AlertTriangle size={18} />
              </div>

              <div className="alert-content">

                <strong>
                  {alert.message}
                </strong>

                <span>
                  Vehicle {alert.vehicle}
                </span>

              </div>

              <time>
                {alert.time}
              </time>

              <RiskBadge
                risk={alert.severity}
              />

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Alerts;