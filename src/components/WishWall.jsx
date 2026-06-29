export default function WishWall({ wish }) {
  return (
    <div className=" mt-10 rounded-[32px] border border-pink-100 bg-white p-8 shadow-[0_0_40px_rgba(236,72,153,0.15)] min-h-[460px] flex flex-col">
      {" "}
      <h2 className="mb-8 text-center text-4xl font-bold text-pink-500">
        My Birthday Wish Wall
      </h2>
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-pink-100 text-4xl">
          {wish.avatar}
        </div>

        <div>
          <h3 className="text-2xl font-bold text-slate-800">{wish.name}</h3>

          <p className="text-slate-400">
            {new Date(wish.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
      <div className="mt-8 rounded-3xl bg-pink-50 p-6">
        <p className="text-lg text-slate-600">{wish.message}</p>
      </div>
    </div>
  );
}
