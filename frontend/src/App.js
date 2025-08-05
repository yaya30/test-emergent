import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SecurityChecker from "./components/SecurityChecker";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SecurityChecker />} />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;