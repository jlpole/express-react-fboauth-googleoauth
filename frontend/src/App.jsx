import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";        // ← IDUGANG!
import Dashboard from "./pages/Dashboard"; // ← IDUGANG!
import Crud from './Crud.jsx';
import Landing from './pages/Landingpage.jsx';
function App() {

  return (

    // < Crud/>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/Landing" />} />
        <Route path= "/Landing" element={<Landing/>}/>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );

}

export default App
