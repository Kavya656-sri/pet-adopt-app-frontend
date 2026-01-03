import { BrowserRouter, Routes, Route } from "react-router-dom";

/* Components */
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

/* Pages */
import Home from "./pages/Home";
import About from "./pages/About";
import AvailablePets from "./pages/AvailablePets";
import PetDetails from "./pages/PetDetails";
import AdoptionProcess from "./pages/AdoptionProcess";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AddPet from "./pages/AddPet";

function App() {
  return (
    <BrowserRouter>
      {/* Top Navigation */}
      <Navbar />

      {/* Main Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/pets" element={<AvailablePets />} />
        <Route path="/pets/:id" element={<PetDetails />} />
        <Route path="/adoption-process" element={<AdoptionProcess />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin */}
        <Route path="/add-pet" element={<AddPet />} />
      </Routes>

      {/* Footer */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
