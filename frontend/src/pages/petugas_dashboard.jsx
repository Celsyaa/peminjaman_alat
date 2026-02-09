import { useEffect, useState } from "react";
import api from "../api/axios";

export default function PetugasDashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/peminjaman").then((res) => setData(res.data));
  }, []);

  const setujui = (id) => {
    api.put(`/peminjaman/setujui/${id}`).then(() => window.location.reload());
  };

  const kembalikan = (id) => {
    api.put(`/peminjaman/kembalikan/${id}`).then(() => window.location.reload());
  };

  return (
    <div>
      <h2>Dashboard Petugas</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Peminjam</th>
            <th>Alat</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.map((p) => (
            <tr key={p.id}>
              <td>{p.nama}</td>
              <td>{p.nama_alat}</td>
              <td>{p.status}</td>
              <td>
                {p.status === "menunggu" && (
                  <button onClick={() => setujui(p.id)}>Setujui</button>
                )}
                {p.status === "disetujui" && (
                  <button onClick={() => kembalikan(p.id)}>Kembalikan</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
