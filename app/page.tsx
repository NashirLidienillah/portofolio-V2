import SmoothScroll from "./components/SmoothScroll";
import Hero from "./components/Hero";
import HorizontalProjects from "./components/HorizontalProjects";
import Navbar from "./components/Navbar";
import About from "./components/About";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar/>
      <main className="bg-zinc-950 min-h-screen text-white overflow-hidden">
        <div id="home">
        <Hero/>
        </div>

        <div id="projects">
        <HorizontalProjects/>
        </div>

        <div id="about">
          <About/>
        </div>
        
        <footer className="h-[50vh] flex flex-col items-center justify-center bg-zinc-900 border-t border-zinc-800">
          <h2 className="text-2xl font-bold text-white mb-2">Mari Berkolaborasi!</h2>
          <p className="text-zinc-500">Footer Area - Ruang untuk naruh kontak, GitHub, atau LinkedIn nanti.</p>
        </footer>

      </main>
    </SmoothScroll>
  );
}