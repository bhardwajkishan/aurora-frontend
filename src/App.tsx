import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Calendar from "./pages/Calendar";
import Dashboard from "./pages/Dashboard";
import Team from "./pages/Team"

function App() {
  return (
    <Routes>
      <Route path="/team" element={<Team/>} />
      <Route element={<MainLayout />}>

        {/* FIRST PAGE */}
        <Route path="/" element={<Dashboard />} />

        {/* CALENDAR */}
        <Route path="/calendar" element={<Calendar />} />

      </Route>

    </Routes>
  );
}

export default App;