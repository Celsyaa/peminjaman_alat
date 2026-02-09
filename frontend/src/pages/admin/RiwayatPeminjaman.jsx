import { useEffect, useState } from "react";
import axios from "axios";

export default function RiwayatPeminjaman() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/peminjaman", {
      withCredentials: true
    }).then(res => setData(res.data));
  }, []);

  return (
    <div className="box">
      <h3>Riwayat Peminjaman Saya</h3>

      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Alat</th>
            <th>Tanggal</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((d, i) => (
            <tr key={d.id}>
              <td>{i + 1}</td>
              <td>{d.nama_alat}</td>
              <td>{d.tanggal_pinjam}</td>
              <td>
                <span className={`status ${d.status}`}>
                  {d.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
