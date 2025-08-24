import React, { useState } from "react";
import axios from "axios";

export default function Contracts() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const createContract = async () => {
    const body = {
      name,
      users: ["000000000000000000000001"],
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 6*24*3600*1000).toISOString(),
      weekdays: [1,2,3,4,5],
      defaultDepartureTime: "08:30",
      route: { origin: {label:"Home"}, destination: {label:"Office"} },
      autoPostExtraSeats: true
    };
    const res = await axios.post("/api/contracts", body);
    setMessage(`Contract created: ${res.data._id}`);
  };

  return (
    <div style={{padding:16}}>
      <h2>Contracts</h2>
      <input placeholder="Contract name" value={name} onChange={e=>setName(e.target.value)} />
      <button onClick={createContract} style={{marginLeft:8}}>Create</button>
      {message && <p>{message}</p>}
    </div>
  );
}
