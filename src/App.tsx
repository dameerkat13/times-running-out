import Particles from "./components/Background/Particles";
import Home from "./pages/Home/Home";

export default function App() {
  return (
    <>
      <div className="background">
        <Particles />
      </div>
      <main className="content">
        <Home />
      </main>
    </>
  );
}
