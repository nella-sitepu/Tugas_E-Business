import React, { useEffect, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ useEffect #1 — Dipanggil sekali saat komponen pertama kali dimount
  useEffect(() => {
    console.log("Komponen dimuat pertama kali.");

    // Simulasi pengambilan data (tanpa API)
    setTimeout(() => {
      const dummyData = [
        { id: 1, title: "Belajar React Dasar" },
        { id: 2, title: "Mengenal useState dan useEffect" },
        { id: 3, title: "Membuat Komponen di React" },
        { id: 4, title: "Props dan State Management" },
        { id: 5, title: "Men-deploy Aplikasi React" },
      ];
      setPosts(dummyData);
      setLoading(false);
      console.log("Data dummy dimuat.");
    }, 1500);
  }, []); // ← hanya dijalankan sekali

  // ✅ useEffect #2 — Dipanggil setiap kali `count` berubah
  useEffect(() => {
    if (count > 0) {
      console.log(`Count berubah menjadi: ${count}`);
    }
  }, [count]); // ← tergantung pada count

  // ✅ useEffect #3 — Contoh efek dengan cleanup
  useEffect(() => {
    const timer = setInterval(() => {
      console.log("Timer berjalan...");
    }, 3000);

    // Cleanup function
    return () => {
      clearInterval(timer);
      console.log("Timer dihentikan (komponen unmount).");
    };
  }, []);

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        padding: "20px",
        maxWidth: "600px",
        margin: "auto",
      }}
    >
      <h1>Contoh useEffect di React</h1>

      <section style={{ marginBottom: "20px" }}>
        <h2>Counter</h2>
        <p>Nilai Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Tambah</button>
        <button onClick={() => setCount(0)} style={{ marginLeft: "10px" }}>
          Reset
        </button>
      </section>

      <section>
        <h2>Data Dummy</h2>
        {loading ? (
          <p>Mengambil data...</p>
        ) : (
          <ul>
            {posts.map((post) => (
              <li key={post.id}>
                <strong>{post.title}</strong>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;