import { useEffect, useState } from "react";
import axios from "axios";

export default function AjukanPeminjaman() {
  const [alat, setAlat] = useState([]);
  const [alatId, setAlatId] = useState("");
  const [tanggal, setTanggal] = useState("");

  useEffect(() => {
    axios.get("http://localhost:3000/api/alat", { withCredentials: true })
      .then(res => setAlat(res.data));
  }, []);

  const handleSubmit = async () => {
    await axios.post(
      "http://localhost:3000/api/peminjaman",
      { alat_id: alatId, tanggal_pinjam: tanggal },
      { withCredentials: true }
    );
    alert("Peminjaman diajukan");
  };

  return (
    <div className="box">
      <h3>Ajukan Peminjaman</h3>

      <select onChange={e => setAlatId(e.target.value)}>
        <option value="">-- Pilih Alat --</option>
        {alat.map(a => (
          <option key={a.id} value={a.id}>{a.nama_alat}</option>
        ))}
      </select>

      <input
        type="date"
        value={tanggal}
        onChange={e => setTanggal(e.target.value)}
      />

      <button onClick={handleSubmit}>Ajukan</button>
    </div>
  );
}
