import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marketplace from "./components/Marketplace";
import Trade from "./components/Trade";
import Explorer from "./components/Explorer";
import Business from "./components/Business";
import Trust from "./components/Trust";
import Smart from "./components/Smart";
import Dashboards from "./components/Dashboards";
import Join from "./components/Join";
import { ScrollTools } from "./components/Extras";

export default function App() {
  return (
    <>
      <ScrollTools />
      <Navbar />
      <main>
        <Hero />
        <Marketplace />
        <Trade />
        <Explorer />
        <Business />
        <Trust />
        <Smart />
        <Dashboards />
        <Join />
      </main>
    </>
  );
}
