import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import About from "./components/About";
import Hero from "./components/Hero";
import WishForm from "./components/WishForm";
import WishWall from "./components/WishWall";
import MusicPlayer from "./components/MusicPlayer";
import { getWishById } from "./api/wishes";

import Admin from "./pages/Admin";

function HomePage() {
  const [wish, setWish] = useState(null);

  useEffect(() => {
    fetchWish();
  }, []);

  const fetchWish = async () => {
    const wishId = localStorage.getItem("wishId");

    if (!wishId) return;

    try {
      const data = await getWishById(wishId);
      setWish(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Hero />
      <About />
      <section className="bg-pink-50 px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2 items-start">
          <WishForm fetchWishes={fetchWish} />
          {wish && <WishWall wish={wish} />}
        </div>
      </section>
    </>
  );
}

export default function App() {
  return (
    <>
      <MusicPlayer />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </>
  );
}
