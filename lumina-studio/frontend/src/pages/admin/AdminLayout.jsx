import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Inbox,
  Camera,
  Image as ImageIcon,
  MessageSquareQuote,
  Newspaper,
  Tags,
  HelpCircle,
  LogOut,
  ExternalLink
} from "lucide-react";
import Aperture from "../../components/Aperture.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { api } from "../../api.js";
import "./Admin.css";

const NAV = [
  { to: "/admin", label: "Tableau de bord", icon: LayoutDashboard, end: true },
  { to: "/admin/inbox", label: "Inbox (messages)", icon: Inbox },
  { to: "/admin/services", label: "Services", icon: Camera },
  { to: "/admin/portfolio", label: "Portfolio", icon: ImageIcon },
  { to: "/admin/temoignages", label: "Témoignages", icon: MessageSquareQuote },
  { to: "/admin/blog", label: "Articles de blog", icon: Newspaper },
  { to: "/admin/tarifs", label: "Grille tarifaire", icon: Tags },
  { to: "/admin/faq", label: "FAQ", icon: HelpCircle }
];

export default function AdminLayout() {
  const { logout, email } = useAuth();
  const navigate = useNavigate();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    api
      .get("/messages")
      .then((msgs) => setUnread(msgs.filter((m) => !m.read).length))
      .catch(() => {});
  }, []);

  function handleLogout() {
    logout();
    navigate("/admin/connexion");
  }

  return (
    <div className="admin-app">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__logo">
          <Aperture size={32} animate={false} />
          <span>Lu<em>Mina</em> Admin</span>
        </div>

        <nav className="admin-nav">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `admin-nav__link ${isActive ? "is-active" : ""}`}
            >
              <item.icon size={17} />
              {item.label}
              {item.to === "/admin/inbox" && unread > 0 && (
                <span className="admin-nav__badge">{unread}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar__footer">
          <a href="/" target="_blank" rel="noreferrer" className="admin-sidebar__view-site">
            <ExternalLink size={13} style={{ marginRight: 6 }} /> Voir le site public
          </a>
          <p style={{ fontSize: "0.78rem", opacity: 0.6, marginBottom: "0.6rem" }}>{email}</p>
          <button className="admin-logout" onClick={handleLogout}>
            <LogOut size={15} /> Se déconnecter
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
