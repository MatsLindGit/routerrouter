import "./App.css";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NoPage from "./pages/NoPage";

function App() {
  return (
    <div className="App">
      <>
        {/* nav stylingen ligger i App.css */}
        <nav>
          <ul>
            <li>
              {/* Link gör navigering mellan olika routes utan att ladda om sidan */}
              {/* När man trycker på länkarna nedan så ändras URL:en och rätt komponent */}
              {/* renderas baserat på den definierade routen. */}
              <Link to="/home">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
        {/* Routes är en komponent som innehåller alla våra routes */}
        {/* BrowserRouter måste ligga i index.js för att fungera korrekt */}
        <Routes>
          {/* Route komponenter definierar enskilda routes */}
          {/* Använder Link för att navigera mellan olika sidor utan att ladda om sidan */}
          <Route path="/" element={<Home />} />             {/* Default route dvs Home */}
          <Route path="/home" element={<Home />} />         {/* Home route */}
          <Route path="/about" element={<About />} />       {/* About route */}
          <Route path="/contact" element={<Contact />} />   {/* Contact route */}
          <Route path="/*" element={<NoPage />} />          {/* Fångar alla andra routes och visar NoPage */}
        </Routes>
      </>
    </div>
  );
}

export default App;
