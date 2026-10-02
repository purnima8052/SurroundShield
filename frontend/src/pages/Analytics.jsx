import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { time: "10:00", risk: 15 },
  { time: "10:05", risk: 20 },
  { time: "10:10", risk: 35 },
  { time: "10:15", risk: 25 },
  { time: "10:20", risk: 55 },
  { time: "10:25", risk: 40 },
  { time: "10:30", risk: 30 }
];

function Analytics() {

  return (
    <div className="page">

      <div className="page-heading">

        <div>

          <p className="eyebrow">
            SYSTEM ANALYTICS
          </p>

          <h2>Performance Overview</h2>

          <p>
            Monitor detection, tracking and risk behaviour.
          </p>

        </div>

      </div>


      <div className="analytics-grid">

        <div className="glass-card">

          <div className="card-header">

            <div>
              <span className="card-label">
                RISK TREND
              </span>

              <h3>Risk Level Over Time</h3>
            </div>

          </div>

          <div className="chart">

            <ResponsiveContainer
              width="100%"
              height={320}
            >

              <LineChart data={data}>

                <XAxis dataKey="time" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="risk"
                  strokeWidth={3}
                  dot={false}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>


        <div className="glass-card">

          <div className="card-header">

            <div>
              <span className="card-label">
                MODEL PERFORMANCE
              </span>

              <h3>Current Metrics</h3>
            </div>

          </div>


          <div className="metric-list">

            <div>
              <span>Detection Confidence</span>
              <strong>93.1%</strong>
            </div>

            <div>
              <span>Tracking Continuity</span>
              <strong>89.7%</strong>
            </div>

            <div>
              <span>Active Tracks</span>
              <strong>04</strong>
            </div>

            <div>
              <span>Warnings Generated</span>
              <strong>12</strong>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Analytics;