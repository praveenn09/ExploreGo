import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";

const UserLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const url = `${import.meta.env.VITE_BASE_URL}/users/logout`;

    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .catch(() => {})
      .finally(() => {
        localStorage.removeItem("token");
        navigate("/login");
      });
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#F7F5F0] flex flex-col items-center justify-center gap-4">
      <BrandLogo theme="light" size="md" />
      <p className="text-sm font-medium text-slate-500">Signing you out safely...</p>
    </div>
  );
};

export default UserLogout;
