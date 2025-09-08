// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import "./app.css";
import Home from "./pages/Home";
import AiAssistant from "./components/AiAssistant";
import Weather from "./components/Weather";
import Krushi from "./components/Krushi";
import Language from "./components/Language"; // assume ye component bhi hai

function App() {
  return (
    <Router>
      <Routes>
        {/* Layout wrapper with Header & Footer */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="ai-assistant" element={<AiAssistant />} />
          <Route path="weather" element={<Weather />} />
          <Route path="krushi" element={<Krushi />} />
          <Route path="language" element={<Language />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
