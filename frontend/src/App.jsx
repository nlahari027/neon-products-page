import { useEffect, useState } from "react";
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
import Pages from "./components/Pages";
import { ScrollTools } from "./components/Extras";
import QuickNav from "./components/QuickNav";
import Toast from "./components/Toast";
import "./polish.css";

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const isPage = hash.startsWith("#/");

  useEffect(() => {
    const change = () => setHash(window.location.hash);
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);

  useEffect(() => {
    if (isPage) window.scrollTo({ top: 0, behavior: "instant" });
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, isPage]);

  return (
    <>
      <ScrollTools />
      <Toast />
      <Navbar />
      {isPage && <Pages route={hash} />}
      <main hidden={isPage}>
        <Hero />
        <QuickNav />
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
