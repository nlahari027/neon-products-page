import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marketplace from "./components/Marketplace";
import Trade from "./components/Trade";
import Explorer from "./components/Explorer";
import { CategoryTicker, ScrollTools } from "./components/Extras";

export default function App() {
  return (
    <>
      <ScrollTools />
      <Navbar />
      <main>
        <Hero />
        <CategoryTicker />
        <Marketplace />
        <Trade />
        <Explorer />
      </main>
    </>
  );
}
