import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Ranks from "./pages/Ranks";
import Rules from "./pages/Rules";
import About from "./pages/About";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ranks" element={<Ranks />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </HashRouter>
  );
}

export default App;