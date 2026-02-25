"use client";
import { useState, useEffect } from "react";

export default function GodModeApp() {
  const [exercise, setExercise] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");
  const [entries, setEntries] = useState([]);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("godmode-next-pwa");
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("godmode-next-pwa", JSON.stringify(entries));
  }, [entries]);

  const addEntry = () => {
    if (!exercise || !sets || !reps || !weight) return;
    const volume = Number(sets) * Number(reps) * Number(weight);
    const oneRM = Number(weight) * (1 + 0.0333 * Number(reps));
    const newEntry = {
      id: Date.now(),
      exercise,
      sets,
      reps,
      weight,
      volume,
      oneRM: oneRM.toFixed(1),
      date: new Date().toLocaleDateString(),
    };
    setEntries([newEntry, ...entries]);
    setExercise(""); setSets(""); setReps(""); setWeight("");
  };

  return (
    <div style={{ background: darkMode ? "#111" : "#fff", color: darkMode ? "#fff" : "#000", minHeight: "100vh", padding: 20 }}>
      <h1 style={{ textAlign: "center", fontSize: 28, marginBottom: 20 }}>🔥 GOD MODE PWA</h1>
      <button onClick={() => setDarkMode(!darkMode)} style={{ marginBottom: 20, padding: 10 }}>Toggle Dark Mode</button>
      <div style={{ marginBottom: 10 }}>
        <input placeholder="Übung" value={exercise} onChange={e => setExercise(e.target.value)} style={{ width: "100%", marginBottom: 5, padding: 8 }}/>
        <input placeholder="Sätze" type="number" value={sets} onChange={e => setSets(e.target.value)} style={{ width: "100%", marginBottom: 5, padding: 8 }}/>
        <input placeholder="Wdh" type="number" value={reps} onChange={e => setReps(e.target.value)} style={{ width: "100%", marginBottom: 5, padding: 8 }}/>
        <input placeholder="Gewicht" type="number" value={weight} onChange={e => setWeight(e.target.value)} style={{ width: "100%", marginBottom: 5, padding: 8 }}/>
      </div>
      <button onClick={addEntry} style={{ padding: 10, width: "100%", marginBottom: 20, background: "#f33", color: "#fff" }}>Track Workout</button>
      <div>
        {entries.map(entry => (
          <div key={entry.id} style={{ background: "#222", padding: 10, marginBottom: 10, borderRadius: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>{entry.exercise}</strong> <span>{entry.date}</span>
            </div>
            <p>{entry.sets} x {entry.reps} @ {entry.weight}kg</p>
            <p>Volumen: {entry.volume} | 1RM: {entry.oneRM}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
