import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [studentName, setStudentName] = useState("");
  const [reason, setReason] = useState("");
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    console.log("Leave list updated");
  }, [leaves]);

  const addLeave = () => {

    if (studentName.trim() === "" || reason.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    if (reason.length < 3) {
      alert("Reason must contain at least 3 characters");
      return;
    }

    const newLeave = {
      id: Date.now(),
      studentName,
      reason
    };

    setLeaves([...leaves, newLeave]);

    setStudentName("");
    setReason("");
  };

  const deleteLeave = (id) => {
    setLeaves(leaves.filter((leave) => leave.id !== id));
  };

  return (

    <div className="container">

      <nav className="navbar">
        <h1>EduLeave</h1>
      </nav>

      <div className="form">

        <input
          type="text"
          placeholder="Enter Student Name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Leave Reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <button onClick={addLeave}>
          Add Leave Request
        </button>

      </div>

      <div className="leave-list">

        {leaves.map((leave) => (

          <div className="card" key={leave.id}>

            <h3>{leave.studentName}</h3>

            <p>{leave.reason}</p>

            <button onClick={() => deleteLeave(leave.id)}>
              Delete
            </button>

          </div>

        ))}

      </div>

      <footer>
        <p>© 2026 EduLeave</p>
      </footer>

    </div>
  );
}

export default App;