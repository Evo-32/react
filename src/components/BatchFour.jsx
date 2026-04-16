import React, { useState, useEffect } from "react";

export default function BatchFour() {
  const initialNames = ["Alice", "Bob", "Charlie", "David", "Eve"];

  const [original, setOriginal] = useState(initialNames);
  const [transfered, setTransfered] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {

      setOriginal((prev) => {
        if (prev.length === 0) {
          clearInterval(interval);
          return prev;
        }
        const first = prev[0];
        setTransfered((t) =>{
          if (t.includes(first)) return t; 
          return [...t,first]
        });

        return prev.slice(1);
      });
    },2000);
    return () => clearInterval(interval)
  }, []);

  return (
    <div>
      <h3>Original Names</h3>

      <ul style={{ backgroundColor: "red" }}>
        {original.map((name, index) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <h3>Transferred Names</h3>
      <ul style={{ backgroundColor: "green" }}>
        {transfered.map((name, index) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}
