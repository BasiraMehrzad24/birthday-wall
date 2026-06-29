import { useState } from "react";
import { createWish } from "../api/wishes";

const avatars = ["🥰", "😊", "🥺", "🤩", "😎", "🐱", "🎂", "🎉"];

export default function WishForm({ fetchWishes }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    try {
      const wish = await createWish({
        name: name || "Anonymous",
        message,
        avatar: avatars[Math.floor(Math.random() * avatars.length)],
      });

      localStorage.setItem("wishId", wish.wishId);

      await fetchWishes();

      setName("");
      setMessage("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section className="relative z-20  px-6 py-10 bg-pink-50">
      {" "}
      <form
        onSubmit={handleSubmit}
        className="rounded-[32px] border border-pink-100 bg-white p-8 shadow-[0_0_40px_rgba(236,72,153,0.15)]"
      >
        <h2 className="mb-6 text-3xl font-bold text-pink-500">Leave a Wish</h2>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Your name (optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-2xl border border-pink-100 px-5 py-4 focus:border-pink-500 focus:outline-none"
          />

          <textarea
            placeholder="Write your birthday wish..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={6}
            className="w-full rounded-2xl border border-pink-100 px-5 py-4 focus:border-pink-500 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full rounded-2xl bg-pink-500 py-4 text-lg font-bold text-white transition hover:bg-pink-600"
          >
            Send Wish
          </button>
        </div>
      </form>
    </section>
  );
}
