import { useEffect, useState } from "react";
import axios from "axios";

export default function Admin() {
  const [authorized, setAuthorized] = useState(null);
  const [wishes, setWishes] = useState([]);

  useEffect(() => {
    const password = prompt("Admin Password");

    if (password === "1234") {
      setAuthorized(true);
      fetchWishes();
    } else {
      setAuthorized(false);
    }
  }, []);

  const fetchWishes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/wishes/admin/all");

      setWishes(res.data);
    } catch (error) {
      console.error("Failed to load wishes:", error);
    }
  };

  if (authorized === null) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...{" "}
      </div>
    );
  }

  if (!authorized) {
    return (
      <div className="flex min-h-screen items-center justify-center text-2xl font-bold text-red-500">
        Access Denied 🚫{" "}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-pink-50 p-10">
      {" "}
      <h1 className="mb-8 text-4xl font-bold text-pink-500">
        Admin Dashboard 🎂{" "}
      </h1>
      <p className="mb-8 text-lg">
        Total Wishes: <strong>{wishes.length}</strong>
      </p>
      <div className="grid gap-6">
        {wishes.map((wish) => (
          <div
            key={wish._id}
            className="rounded-3xl bg-white p-6 shadow-[0_0_20px_rgba(236,72,153,0.12)]"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">{wish.avatar}</div>

              <div>
                <h3 className="font-bold text-xl">{wish.name}</h3>

                <p className="text-sm text-slate-500">
                  {new Date(wish.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            <p className="mt-4 text-slate-700">{wish.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
