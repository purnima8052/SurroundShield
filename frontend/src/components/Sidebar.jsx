import {
  LayoutDashboard,
  Video,
  BarChart3,
  Bell,
  Settings,
  ShieldCheck
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard
    },
    {
      id: "monitoring",
      label: "Live Monitor",
      icon: Video
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: BarChart3
    },
    {
      id: "alerts",
      label: "Alerts",
      icon: Bell
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings
    }
  ];

  return (
    <aside className="sidebar">

      <div className="logo-section">

        <div className="logo-icon">
          <ShieldCheck size={25} />
        </div>

        <div>
          <h2>SurroundShield</h2>
          <span>Driver Assistance</span>
        </div>

      </div>

      <nav>

        <p className="menu-title">
          MAIN MENU
        </p>

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <button
              key={item.id}
              className={`nav-item ${
                activePage === item.id ? "active" : ""
              }`}
              onClick={() => setActivePage(item.id)}
            >

              <Icon size={19} />

              <span>{item.label}</span>

            </button>
          );
        })}

      </nav>

      <div className="sidebar-bottom">

        <div className="system-status">

          <div className="status-dot"></div>

          <div>
            <strong>System Online</strong>
            <span>Monitoring active</span>
          </div>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;