import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]); // Menyimpan data pengguna
  const [loading, setLoading] = useState(true); // Indikator loading
  const [error, setError] = useState(null); // Menyimpan pesan error jika ada

  // ✅ useEffect dijalankan sekali saat komponen pertama kali dimuat
  useEffect(() => {
    // Panggil API
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Gagal mengambil data dari API");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data); // Simpan data ke state
        setLoading(false); // Matikan indikator loading
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []); // [] memastikan hanya dijalankan sekali (saat mount)

  // 🧭 Tampilan saat loading
  if (loading) return <p>Loading data...</p>;

  // ⚠️ Tampilan saat error
  if (error) return <p>Error: {error}</p>;

  // ✅ Tampilan data jika sukses
  return (
    <div style={{ padding: "20px" }}>
      <h2>Daftar Pengguna</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;