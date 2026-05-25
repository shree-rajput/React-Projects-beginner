import React, { useState } from "react";

function App() {
  const [flight, setFlight] = useState("one-way");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  function BookFlight() {
    // Validation for empty departure date
    if (!departureDate) {
      alert("Please select departure date");
      return;
    }

    // Validation for return flight
    if (flight === "return") {
      if (!returnDate) {
        alert("Please select return date");
        return;
      }

      if (new Date(returnDate) < new Date(departureDate)) {
        alert("Return date cannot be before departure date");
        return;
      }
    }

    // Success message
    if (flight === "one-way") {
      alert(`One-way flight booked for ${departureDate}`);
    } else {
      alert(`Return flight booked from ${departureDate} to ${returnDate}`);
    }
  }

  return (
    <div>
      <h1>Flight Booker</h1>

      {/* Flight Type Dropdown */}
      <select value={flight} onChange={(e) => setFlight(e.target.value)}>
        <option value="one-way">One Way</option>
        <option value="return">Return</option>
      </select>

      <br />
      <br />

      {/* Departure Date */}
      <input
        type="date"
        value={departureDate}
        onChange={(e) => setDepartureDate(e.target.value)}
      />

      <br />
      <br />

      {/* Return Date */}
      {flight === "return" && (
        <>
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
          />

          <br />
          <br />
        </>
      )}

      {/* Button */}
      <button onClick={BookFlight}>Book Flight</button>
    </div>
  );
}

export default App;
