import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./contexts/AppContext";
import { Toaster } from "./components/ui/toaster";

// Pages
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import Quiz from "./pages/Quiz";
import Tests from "./pages/Tests";
import RandomTest from "./pages/RandomTest";
import SameTest from "./pages/SameTest";
import Starred from "./pages/Starred";
import Dictionary from "./pages/Dictionary";
import Settings from "./pages/Settings";

function App() {
  return (
    <AppProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/tests" element={<Tests />} />
            <Route path="/test/random" element={<RandomTest />} />
            <Route path="/test/same" element={<SameTest />} />
            <Route path="/starred" element={<Starred />} />
            <Route path="/dictionary" element={<Dictionary />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </BrowserRouter>
        <Toaster />
      </div>
    </AppProvider>
  );
}

export default App;
