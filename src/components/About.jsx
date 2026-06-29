import { useState } from "react";

export default function About() {
  const [opened, setOpened] = useState(false);

  return (
    <section className="bg-pink-50 px-6 py-24 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {!opened ? (
          <div className="relative mx-auto max-w-3xl rounded-[50px] bg-white p-12 text-center shadow-[0_0_50px_rgba(236,72,153,0.18)]">
            <div className="mb-6 text-8xl animate-bounce">🎁</div>
            <h2 className="mb-4 text-5xl font-bold text-pink-500">
              A Secret Birthday Gift
            </h2>
            <p className="mb-6 text-lg text-slate-600">
              Someone special left a surprise for you...
            </p>
            <div className="mx-auto mb-8 max-w-md rounded-3xl bg-pink-50 p-6">
              <p className="text-xl font-semibold text-slate-700">
                Did you smile today? 😊
              </p>
              <p className="mt-2 text-slate-500">
                If not, maybe this little gift will help.
              </p>
            </div>
            <button
              onClick={() => setOpened(true)}
              className="rounded-3xl bg-pink-500 px-10 py-4 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-pink-600"
            >
              Open The Gift
            </button>
          </div>
        ) : (
          <div className="grid items-center gap-16 md:grid-cols-2">
            {/* Photo Card */}
            <div className="relative">
              <div className="absolute -left-12 -top-12 text-6xl animate-bounce">
                💖
              </div>

              <div className="absolute -right-10 top-10 text-5xl animate-pulse">
                ✨
              </div>

              <div className="absolute -left-10 bottom-20 text-5xl animate-bounce">
                🌸
              </div>

              <div className="absolute -right-8 -bottom-8 text-6xl animate-pulse">
                🎂
              </div>

              <div className="absolute left-10 -bottom-10 text-6xl animate-bounce">
                🌸
              </div>
              <div className="absolute right-20 -top-8 text-5xl animate-bounce">
                🌸
              </div>

              <div className="rotate-[-3deg] overflow-hidden rounded-[40px] border-4 border-white bg-white p-3 shadow-[0_0_50px_rgba(236,72,153,0.25)] transition duration-500 hover:rotate-0 hover:scale-105">
                <img
                  src="/me.webp"
                  alt="Basira"
                  className="h-[550px] w-full rounded-[30px] object-cover"
                />

                <div className="bg-white p-5 text-center">
                  <h3 className="text-2xl font-bold text-pink-500">
                    Basira ✨
                  </h3>

                  <p className="mt-2 text-slate-500">Birthday Week 2026 🎉</p>
                </div>
              </div>
            </div>

            {/* Message */}
            <div>
              <span className="mb-4 inline-block rounded-full bg-pink-100 px-5 py-2 font-semibold text-pink-500">
                💌 Personal Message
              </span>

              <h2 className="mb-6 text-5xl font-bold leading-tight text-pink-500">
                Thank You For Being Here 💖
              </h2>

              <p className="mb-6 text-lg leading-relaxed text-slate-600">
                Welcome to my little birthday corner on the internet. Every wish
                written here becomes a memory that I can keep forever.
              </p>

              <p className="mb-6 text-lg leading-relaxed text-slate-600">
                Instead of messages disappearing in chats, I wanted a place
                where kindness, happiness and birthday memories could stay
                together.
              </p>

              <p className="mb-10 text-lg leading-relaxed text-slate-600">
                Thank you for taking a moment to visit, smile, and celebrate
                with me. Your presence is already a gift.
              </p>

              <div className="grid grid-cols-3 gap-4">
                <div className="rounded-3xl bg-white p-5 text-center shadow-[0_0_20px_rgba(236,72,153,0.12)]">
                  <p className="font-semibold">Turst in God</p>
                </div>

                <div className="rounded-3xl bg-white p-5 text-center shadow-[0_0_20px_rgba(236,72,153,0.12)]">
                  <p className="font-semibold">Keep Going</p>
                </div>

                <div className="rounded-3xl bg-white p-5 text-center shadow-[0_0_20px_rgba(236,72,153,0.12)]">
                  <p className="font-semibold">Never Give Up</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
