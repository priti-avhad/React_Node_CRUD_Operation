import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./components/Home.jsx";
import AddQuestion from "./components/AddQuestion.jsx";
import ViewQuestion from "./components/ViewQuestion.jsx";
import UpdateQuestion from "./components/UpdateQuestion.jsx";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <a className="navbar-brand" href="#">Test Manager</a>
        <ul className="navbar-nav ms-auto">
          <li className="nav-item"><Link className="nav-link" to="/home">Home</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/add-question">Add New Question</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/view-question">View Question</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/add-question" element={<AddQuestion />} />
        <Route path="/view-question" element={<ViewQuestion />} />
        <Route path="/update/:id" element={<UpdateQuestion />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
