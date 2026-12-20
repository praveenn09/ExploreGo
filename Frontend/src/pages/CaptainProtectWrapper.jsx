import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CaptainDataContext } from "../context/CaptainContext";
import axios from "axios";
import BrandLogo from "../components/BrandLogo";

const CaptainProtectWrapper = ({ children }) => {
  const navigate = useNavigate();
  const { setCaptain } = useContext(CaptainDataContext);
  const [isLoading, setIsLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const getProfile = async () => {
      if (!token) {
        navigate("/captain-login");
        return;
      }

      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/captains/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 200) {
          setCaptain(response.data.captain);
        }
      } catch (error) {
        console.log(error);
        localStorage.removeItem("token");
        navigate("/captain-login");
      } finally {
        setIsLoading(false);
      }
    };

    getProfile();
  }, [token, navigate, setCaptain]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#071B1E] flex flex-col items-center justify-center gap-4">
        <BrandLogo theme="dark" size="md" badge="CAPTAIN" />
        <p className="text-sm font-medium text-slate-300">Connecting Captain Console...</p>
      </div>
    );
  }

  return children;
};

export default CaptainProtectWrapper;
