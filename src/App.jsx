import React from "react";
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import Mission from "./pages/Mission";
import Vision from "./pages/Vision";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/vision" element={<Vision />} />
      </Routes>
    </>
  );
};

export default App;
