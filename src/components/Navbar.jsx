import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const links = [
    { to: "/", label: "Home" },
    { to: "/messages", label: "Messages" },
    { to: "/gallery", label: "Gallery" },
    { to: "/about", label: "About-Teacher Day" },
    { to: "/thankyou", label: "Thank You" },
  ];

  return (
    <header className="navbar">
      <div className="nav-inner">
        <div className="brand">Teachers' Day</div>
        <nav className="nav-links">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              style={({ isActive }) => ({
                background: isActive ? "rgba(255,255,255,0.08)" : "transparent",
              })}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
