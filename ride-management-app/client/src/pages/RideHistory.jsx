import React, { useEffect, useState } from "react";
import axios from "axios";

export default function RideHistory() {
  const [rides, setRides] = useState([]);
  const demoUser = "000000000000000000000001"; // replace with real user id

  useEffect(() => {
    axios.get(`/api/rides/history/${demoUser}`).then(r => setRides(r.data));
  }, []);

  return (
    <div style={{padding:16}}>
      <h2>Ride History</h2>
      {rides.map(r => (
        <div key={r._id} style={{border:'1px solid #ddd', padding:12, margin:'8px 0'}}>
          <div><strong>From:</strong> {r.origin?.label}</div>
          <div><strong>To:</strong> {r.destination?.label}</div>
          <div><strong>Date:</strong> {new Date(r.date).toLocaleString()}</div>
          <div><strong>Status:</strong> {r.status}</div>
        </div>
      ))}
      {rides.length === 0 && <p>No rides yet.</p>}
    </div>
  );
}
