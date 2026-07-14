import Nav from '../Components/Navbar.jsx';
import Carousel from '../Components/Carousel.jsx';
import LoginModal from '../Components/LoginModal.jsx';
import { useState } from "react";





export default function Landing() {
  const [isModalOpen, setModalOpen] = useState(false);
  return (
    <>
      <Nav onLoginClick={() => setModalOpen(true)} />
      <div className="pt-32">
        <Carousel />
      </div>

      <LoginModal
        isModalOpen={isModalOpen}
        setModalOpen={setModalOpen}
      />
    </>
  );
}