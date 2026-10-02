import {
  Bell,
  Wifi,
  CircleUserRound
} from "lucide-react";

function Topbar() {

  return (
    <header className="topbar">

      <div>
        <p className="topbar-small">
          INTELLIGENT VEHICLE MONITORING
        </p>

        <h1>
          SurroundShield
        </h1>
      </div>

      <div className="topbar-actions">

        <div className="connection">
          <Wifi size={17} />
          <span>Connected</span>
        </div>

        <button className="icon-button">
          <Bell size={19} />
          <span className="notification-dot"></span>
        </button>

        <button className="profile-button">
          <CircleUserRound size={25} />
        </button>

      </div>

    </header>
  );
}

export default Topbar;