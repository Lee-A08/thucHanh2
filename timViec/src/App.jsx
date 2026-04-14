import { Routes, Route } from "react-router-dom";

// import các trang
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Jobs from "./pages/Jobs";
import Feedback from "./pages/Feedback";

// import menu
import Header from "./components/Header";

function App() {
  return (
    <>
      {/* Menu */}
      <Header />

      {/* Nội dung trang */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/feedback" element={<Feedback />} />
      </Routes>
    </>
  );
}

export default App;