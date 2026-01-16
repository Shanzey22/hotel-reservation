import React, { useState } from "react";
import {
  generateRooms,
  findBestRooms,
  MAX_BOOKING
} from "./utils";

export default function App() {
  const [rooms, setRooms] = useState(generateRooms());
  const [count, setCount] = useState(1);

  const bookRooms = () => {
    if (count < 1 || count > MAX_BOOKING) {
      alert("You can book 1 to 5 rooms only");
      return;
    }
    const selected = findBestRooms(rooms, count);
    if (!selected) {
      alert("Not enough rooms available");
      return;
    }
    setRooms(prev =>
      prev.map(r =>
        selected.find(s => s.roomNumber === r.roomNumber)
          ? { ...r, occupied: true }
          : r
      )
    );
  };

  const reset = () => {
    setRooms(generateRooms());
  };

  const randomize = () => {
    setRooms(prev =>
      prev.map(r => ({
        ...r,
        occupied: Math.random() < 0.35
      }))
    );
  };

  return (
    <div className="container">
      <h1>Hotel Room Reservation System</h1>

      <div className="controls">
        <input
          type="number"
          min="1"
          max="5"
          value={count}
          onChange={e => setCount(+e.target.value)}
        />
        <button onClick={bookRooms}>Book</button>
        <button onClick={randomize}>Random</button>
        <button onClick={reset}>Reset</button>
      </div>

      {[...Array(10)].map((_, idx) => {
        const floor = 10 - idx;
        const floorRooms = rooms.filter(r => r.floor === floor);
        return (
          <div key={floor} className="floor">
            <span className="label">Floor {floor}</span>
            {floorRooms.map(r => (
              <div
                key={r.roomNumber}
                className={`room ${r.occupied ? "occupied" : "free"}`}
              >
                {r.roomNumber}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
