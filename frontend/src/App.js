import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import WorkshopsPage from "./pages/WorkshopsPage";

import "./App.css";
import AuthCallback from "./pages/AuthCallback";



function App() {
  return (
    <Router>
      <div className="app-layout">
        <Header />

        <main className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/workshops" element={<WorkshopsPage />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
