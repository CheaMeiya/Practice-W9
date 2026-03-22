// src/components/Log.jsx
import React from "react";

export default function Log({ log }) {
  const className = `
    ${log.isPlayer ? "log--player" : "log--monster"}
    ${log.isDamage ? "log--damage" : "log--heal"}
  `.trim();

  return (
    <li className={className}>
      {log.isPlayer ? "Player " : "Monster "}
      {log.text}
    </li>
  );
}