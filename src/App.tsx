import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import MatrixRain from "./components/MatrixRain";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Demo from "./components/Demo";
import Installation from "./components/Installation";
import Download from "./components/Download";
import Screenshots from "./components/Screenshots";
import Footer from "./components/Footer";
import Docs from "./components/Docs";

function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Demo />
      <Screenshots />
      <Download />
      <Installation />
      <Footer />
    </>
  );
}

function App() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <MatrixRain />
      <Nav />
      <Routes>
        <Route path="/docs" element={<Docs />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
