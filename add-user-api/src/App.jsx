import React from "react";
import { useEffect, useState } from "react";
import "./App.css";
import { NavLink } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import UserAdd from "./UserAdd.jsx";
import UserList from "./UserList.jsx";

function App() {
  return (
    <div>
      <h1>User Management App</h1>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/add">Add User</NavLink>

      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/add" element={<UserAdd />} />
      </Routes>
    </div>
  );
}

export default App;
