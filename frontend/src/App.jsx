import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import AddDesign from "./components/AddDesign";
import ShowDesign from "./components/ShowDesign";
import EditDesign from "./components/EditDesign";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddDesign />} />
          <Route path="/edit/:id" element={<EditDesign />} />
          <Route path="/:id" element={<ShowDesign />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
