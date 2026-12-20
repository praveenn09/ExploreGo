import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserDataContext } from "../context/UserContext";
import axios from "axios";
import BrandLogo from "../components/BrandLogo";

const UserProtectWrapper = ({ children }) => {
  const { setUser } = useContext(UserDataContext);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    const getProfile = async () => {
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const url = `${import.meta.env.VITE_BASE_URL}/users/profile`;
        const response = await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.status === 200) {
          setUser(response.data.user);
        }
      } catch (error) {
        console.log(error);
        localStorage.removeItem("token");
        navigate("/login");
      } finally {
        setIsLoading(false);
      }
    };

    getProfile();
  }, [token, navigate, setUser]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F7F5F0] flex flex-col items-center justify-center gap-4">
        <BrandLogo theme="light" size="md" />
        <p className="text-sm font-medium text-slate-500">Loading your journey...</p>
      </div>
    );
  }

  return <>{children}</>;
};

export default UserProtectWrapper;
