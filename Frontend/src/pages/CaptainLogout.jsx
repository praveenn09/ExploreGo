import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";

const CaptainLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const url = `${import.meta.env.VITE_BASE_URL}/captains/logout`;
    const token = localStorage.getItem("token");

    axios
      .get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .catch(() => {})
      .finally(() => {
        localStorage.removeItem("token");
        navigate("/captain-login");
      });
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#071B1E] flex flex-col items-center justify-center gap-4">
      <BrandLogo theme="dark" size="md" badge="CAPTAIN" />
      <p className="text-sm font-medium text-slate-300">Closing captain shift...</p>
    </div>
  );
};

export default CaptainLogout;
