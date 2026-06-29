import { useEffect, useState } from "react";
import axios from "axios";
const password = prompt("Admin Password");

export default function Admin() {
  const [wishes, setWishes] = useState([]);

  useEffect(() => {
    fetchWishes();
  }, []);

  const fetchWishes = async () => {
    const res = await axios.get("http://localhost:5000/api/wishes/admin/all");
    console.log(res.data);

    setWishes(res.data);
  };

  if (password !== "1234") {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Access Denied
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-pink-50 p-10">
      <h1 className="mb-8 text-4xl font-bold text-pink-500">
        Admin Dashboard 🎂
      </h1>

      <p className="mb-8">Total Wishes: {wishes.length}</p>

      <div className="grid gap-6">
        {wishes.map((wish) => (
          <div key={wish._id} className="rounded-3xl bg-white p-6 shadow">
            <div className="flex items-center gap-4">
              <div className="text-3xl">{wish.avatar}</div>

              <div>
                <h3 className="font-bold">{wish.name}</h3>

                <p className="text-sm text-slate-500">
                  {new Date(wish.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            <p className="mt-4">{wish.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
