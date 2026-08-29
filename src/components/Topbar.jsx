import { Bell, Menu } from "lucide-react";

export default function Topbar({ activePage, onMenuClick }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobile-menu" onClick={onMenuClick}>
          <Menu size={20} />
        </button>

        <div>
          <div className="breadcrumb">EVENTS / TECHNOVA 2026</div>
          <h1>{activePage}</h1>
        </div>
      </div>

      <div className="topbar-right">
        <div className="live-status">
          <span className="live-dot" />
          EVENT LIVE
        </div>

        <button className="icon-button">
          <Bell size={18} />
          <span className="notification-dot" />
        </button>

        <div className="top-avatar">AD</div>
      </div>
    </header>
  );
}