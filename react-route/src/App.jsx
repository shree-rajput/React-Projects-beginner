import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Login from "./Login.jsx";
import College from "./College.jsx";
import Details from "./Details.jsx";
import Department from "./Department.jsx";
import Student from "./Student.jsx";

const App = () => {
  return (
    <>
      {/* <Navbar /> */}
      <Routes>
        <Route element={<Navbar />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
        </Route>

        <Route path="/college" element={<College />}>
          <Route path="details" element={<Details />} />
          <Route path="department" element={<Department />} />
          <Route index element={<Student />} />
        </Route>
        <Route path="/*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
};

export default App;
