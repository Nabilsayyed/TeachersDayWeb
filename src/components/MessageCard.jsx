import React from "react";

export default function MessageCard({ message }) {
  return (
    <div className="card">
      <p>“{message}”</p>
    </div>
  );
}
