// src/components/Game.jsx
import React, { useState } from "react";
import Entity from "./Entity";
import Log from "./Log";
import GameOver from "./GameOver"; // ✅ added

// HELPER FUNCTIONS
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// LOG CREATORS
function createLogAttack(who, damage) {
  return {
    isPlayer: who === "player",
    isDamage: true,
    text: `${who} takes ${damage} damage`,
  };
}

function createLogHeal(who, healing) {
  return {
    isPlayer: who === "player",
    isDamage: false,
    text: `${who} heals ${healing} HP`,
  };
}

export default function Game() {
  // STATES
  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [logs, setLogs] = useState([]);
  const [currentRound, setCurrentRound] = useState(0); // ✅ added

  const isGameOver = playerHealth <= 0 || monsterHealth <= 0;

  // ✅ computed
  const canUseSpecial = currentRound % 3 === 0;

  // ATTACK HANDLER
  const attackHandler = () => {
    const monsterDamage = getRandomValue(5, 12);
    const playerDamage = getRandomValue(5, 12);

    setMonsterHealth(prev => Math.max(prev - monsterDamage, 0));
    setPlayerHealth(prev => Math.max(prev - playerDamage, 0));

    setLogs(prev => [
      createLogAttack("monster", monsterDamage),
      createLogAttack("player", playerDamage),
      ...prev,
    ]);

    setCurrentRound(prev => prev + 1); // ✅ added
  };

  // SPECIAL ATTACK HANDLER
  const specialAttackHandler = () => {
    const monsterDamage = getRandomValue(10, 25);
    const playerDamage = getRandomValue(5, 12);

    setMonsterHealth(prev => Math.max(prev - monsterDamage, 0));
    setPlayerHealth(prev => Math.max(prev - playerDamage, 0));

    setLogs(prev => [
      createLogAttack("player", monsterDamage),
      createLogAttack("monster", playerDamage),
      ...prev,
    ]);

    setCurrentRound(prev => prev + 1); // ✅ added
  };

  // HEAL HANDLER
  const healHandler = () => {
    const healValue = getRandomValue(8, 15);
    const monsterDamage = getRandomValue(5, 12);

    setPlayerHealth(prev =>
      Math.max(Math.min(prev + healValue, 100) - monsterDamage, 0)
    );

    setLogs(prev => [
      createLogHeal("player", healValue),
      createLogAttack("monster", monsterDamage),
      ...prev,
    ]);

    setCurrentRound(prev => prev + 1); // ✅ added
  };

  // SURRENDER HANDLER
  const surrenderHandler = () => setPlayerHealth(0);

  // RESTART GAME
  const restartHandler = () => {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setLogs([]);
    setCurrentRound(0); // ✅ added
  };

  // GAME OVER MESSAGE (using GameOver component)
  const renderGameOver = () => {
    if (!isGameOver) return null;

    let winner = null;

    if (playerHealth <= 0 && monsterHealth <= 0) winner = "draw";
    else if (playerHealth <= 0) winner = "Monster";
    else if (monsterHealth <= 0) winner = "Player";

    return <GameOver winner={winner} onRestart={restartHandler} />;
  };

  // RENDER LOGS
  const renderLogs = () => (
    <section id="log" className="container">
      <ul>
        {logs.map((log, index) => (
          <Log key={index} log={log} />
        ))}
      </ul>
    </section>
  );

  // MAIN TEMPLATE
  return (
    <>
      {renderGameOver()}

      <Entity name="Player" health={playerHealth} />
      <Entity name="Monster" health={monsterHealth} />

      <section id="controls">
        <button onClick={attackHandler} disabled={isGameOver}>
          ATTACK
        </button>

        <button
          onClick={specialAttackHandler}
          disabled={isGameOver || !canUseSpecial} // ✅ fixed
        >
          SPECIAL !
        </button>

        <button onClick={healHandler} disabled={isGameOver}>
          HEAL
        </button>

        <button onClick={surrenderHandler} disabled={isGameOver}>
          SURRENDER
        </button>
      </section>

      {renderLogs()}
    </>
  );
}