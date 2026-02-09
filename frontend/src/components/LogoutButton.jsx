import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
    const navigate = useNavigate();

    const logout = async () => {
        await api.post("/auth/logout");
        localStorage.removeItem("user");
        navigate("/login");
    };
    return <button onClick={logout}><Logout></Logout></button>
}