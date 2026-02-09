import { useEffect, useState } from "react";
import api from "../api/axios";
import LogoutButton from "../components/LogoutButton";

export default function Riwayat() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/peminjaman/saya")
      .then((res) => setData(res.data))
      .catch((err) => alert(err.response.data.message));
  }, []);

  return (
    <div>
      <h2>Riwayat Peminjaman Saya</h2>
      <LogoutButton />

      <table border="1">
        <thead>
          <tr>
            <th>Alat</th>
            <th>Tanggal</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((p) => (
            <tr key={p.id}>
              <td>{p.nama_alat}</td>
              <td>{p.tanggal_pinjam}</td>
              <td>{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
