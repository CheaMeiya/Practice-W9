// src/components/Entity.jsx
import React from "react";

export default function Entity({ name, health }) {
  // Clamp health between 0 and 100 (fix edge cases)
  const safeHealth = Math.max(0, Math.min(health, 100));

  // Determine health bar color based on health percentage
  const healthColor = safeHealth > 50 ? "green" : safeHealth > 20 ? "orange" : "red";

  return (
    <section className="container">
      <h2>{name}</h2>
      <div className="healthbar">
        <div
          className="healthbar__value"
          style={{ width: safeHealth + "%", backgroundColor: healthColor }}
        ></div>
      </div>
      <p>{safeHealth} HP</p>
    </section>
  );
}