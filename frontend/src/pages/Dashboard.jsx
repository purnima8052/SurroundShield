import {
  Car,
  AlertTriangle,
  Radar,
  Activity
} from "lucide-react";

import StatCard from "../components/StatCard";
import RiskBadge from "../components/RiskBadge";

import { vehicleData, alertData } from "../data/mockData";

function Dashboard() {

  return (
    <div className="page">

      <div className="page-heading">

        <div>
          <p className="eyebrow">
            REAL-TIME OVERVIEW
          </p>

          <h2>Safety Dashboard</h2>

          <p>
            Monitor surrounding vehicles and collision-risk conditions.
          </p>
        </div>

        <RiskBadge risk="Safe" />

      </div>


      {/* Statistics */}

      <section className="stats-grid">

        <StatCard
          title="Tracked Objects"
          value="04"
          subtitle="Currently detected"
          icon={Car}
        />

        <StatCard
          title="Active Alerts"
          value="02"
          subtitle="Requires attention"
          icon={AlertTriangle}
          danger
        />

        <StatCard
          title="Detection Confidence"
          value="93.1%"
          subtitle="Average confidence"
          icon={Radar}
        />

        <StatCard
          title="System Status"
          value="Active"
          subtitle="Monitoring in real-time"
          icon={Activity}
        />

      </section>


      <section className="dashboard-grid">

        {/* Camera */}

        <div className="glass-card camera-card">

          <div className="card-header">

            <div>
              <span className="card-label">
                LIVE FEED
              </span>

              <h3>Front Camera</h3>
            </div>

            <span className="live-indicator">
              <span></span>
              LIVE
            </span>

          </div>


          <div className="camera-placeholder">

            <div className="camera-overlay">

              <div className="detected-box box-warning">
                <span>V-02 • 8.7m</span>
              </div>

              <div className="detected-box box-safe">
                <span>V-03 • 25.2m</span>
              </div>

              <div className="detected-box box-critical">
                <span>V-04 • 6.3m</span>
              </div>

            </div>

            <div className="camera-message">
              <Car size={42} />
              <span>Camera feed preview</span>
              <small>Backend connection pending</small>
            </div>

          </div>

        </div>


        {/* Risk summary */}

        <div className="glass-card risk-card">

          <div className="card-header">

            <div>
              <span className="card-label">
                RISK ANALYSIS
              </span>

              <h3>Current Environment</h3>
            </div>

          </div>


          <div className="risk-main">

            <div className="risk-circle">

              <strong>SAFE</strong>
              <span>Overall</span>

            </div>

          </div>


          <div className="risk-levels">

            <div>
              <span className="risk-line safe"></span>
              Safe
              <strong>01</strong>
            </div>

            <div>
              <span className="risk-line caution"></span>
              Caution
              <strong>01</strong>
            </div>

            <div>
              <span className="risk-line warning"></span>
              Warning
              <strong>01</strong>
            </div>

            <div>
              <span className="risk-line critical"></span>
              Critical
              <strong>01</strong>
            </div>

          </div>

        </div>

      </section>


      {/* Vehicles */}

      <section className="glass-card">

        <div className="card-header">

          <div>
            <span className="card-label">
              TRACKED VEHICLES
            </span>

            <h3>Nearby Objects</h3>
          </div>

          <button className="text-button">
            View all
          </button>

        </div>


        <div className="table-wrapper">

          <table>

            <thead>

              <tr>
                <th>ID</th>
                <th>TYPE</th>
                <th>DISTANCE</th>
                <th>SPEED</th>
                <th>CLOSING RATE</th>
                <th>CONFIDENCE</th>
                <th>RISK</th>
              </tr>

            </thead>

            <tbody>

              {vehicleData.map((vehicle) => (

                <tr key={vehicle.id}>

                  <td>
                    <strong>{vehicle.id}</strong>
                  </td>

                  <td>{vehicle.type}</td>

                  <td>{vehicle.distance} m</td>

                  <td>{vehicle.speed} km/h</td>

                  <td>{vehicle.closingRate} m/s</td>

                  <td>{vehicle.confidence}%</td>

                  <td>
                    <RiskBadge risk={vehicle.risk} />
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </section>


      {/* Alerts */}

      <section className="glass-card">

        <div className="card-header">

          <div>
            <span className="card-label">
              RECENT EVENTS
            </span>

            <h3>Safety Alerts</h3>
          </div>

        </div>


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

              <RiskBadge risk={alert.severity} />

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default Dashboard;