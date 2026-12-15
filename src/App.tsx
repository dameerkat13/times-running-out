import { Routes, Route } from "react-router-dom";
import Particles from "./components/Background/Particles";
import Navbar from "./components/NavBar/NavBar";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Projects from "./pages/Projects/Projects";
import Profile from "./pages/About/Profile";
import Stopwatch from "./pages/Stopwatch/Stopwatch";

export default function App() {
  return (
    <>
      <div className="background">
        <Particles
          particleColors={["#2b2d31", "#f2a541", "#f3f3f1"]}
          particleCount={500}
          particleSpread={3}
          speed={0.1}
          particleBaseSize={30}
          glow={0.1}
          twinkle={0.3}
          moveParticlesOnHover
          hoverEffect="attract"
          sizeRandomness={1}
          shape="circle"
          depthOfField={0}
          connections={false}
          connectionDistance={110}
          particleHoverFactor={0.3}
          hoverRadius={75}
          drift="down"
          driftSpeed={0.01}
          alphaParticles
          disableRotation={false}
          cameraDistance={25}
          variation={0}
          opacity={1}
          clickBurst={false}
          intro
          lightMode={false}
        />
      </div>

      <Navbar />

      <main className="content">
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/stopwatch" element={<Stopwatch />} />
        </Routes>
        
      </main>
      
      <Footer />
    </>
  );
}
