import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import World from "./pages/world";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<World />} />
      </Routes>
    </Router>
  );
}
