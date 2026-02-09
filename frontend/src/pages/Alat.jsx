import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import LogoutButton from "../components/LogoutButton";

export default function Alat() {
  const [alat, setAlat] = useState([]);

  useEffect(() => {
    api.get("/alat")
      .then((res) => setAlat(res.data))
      .catch((err) => alert(err.response.data.message));
  }, []);

  return (
    <div>
      <h2>Data Alat</h2>
      <ul>
        {alat.map((a) => (
          <li key={a.id}>{a.nama_alat}</li>
        ))}
      </ul>
    </div>
  );
}
