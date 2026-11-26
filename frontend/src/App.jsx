import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import Monitoring from "./pages/Monitoring";
import Analytics from "./pages/Analytics";
import Alerts from "./pages/Alerts";
import Settings from "./pages/Settings";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [activePage, setActivePage] = useState("dashboard");


  // Login screen

  if (!isLoggedIn) {
    return (
      <Login
        onLogin={() => setIsLoggedIn(true)}
      />
    );
  }


  // Dashboard navigation

  const renderPage = () => {

    switch (activePage) {

      case "dashboard":
        return <Dashboard />;

      case "monitoring":
        return <Monitoring />;

      case "analytics":
        return <Analytics />;

      case "alerts":
        return <Alerts />;

      case "settings":
        return <Settings />;

      default:
        return <Dashboard />;
    }

  };


  return (
    <div className="app">

      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="main-area">

        <Topbar />

        <main className="content">
          {renderPage()}
        </main>

      </div>

    </div>
  );
}

export default App;