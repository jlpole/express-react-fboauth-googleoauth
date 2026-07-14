import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/auth/user", {
      withCredentials: true,
    })
    .then(({ data }) => {
      if (data.user) {
        setUser(data.user);
      } else {
        navigate("/login");
      }
    })
    .catch(() => navigate("/login"));
  }, []);

  const handleLogout = () => {
    axios.get("http://localhost:5000/auth/logout", {
      withCredentials: true,
    })
    .then(() => navigate("/Landing"));
  };

  if (!user) return (
    <div className="flex items-center justify-center h-screen">
      <p className="text-gray-500 text-lg">Loading...</p>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      
      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center gap-4">
        
        {/* Avatar */}
    <img
  src={user.photo}
  alt="avatar"
  className="w-20 h-20 rounded-full border-2 border-blue-500 outline-none"
  //                                                          ↑ add ni
/>

        {/* Name */}
        <h2 className="text-2xl font-bold text-gray-800">
          Hello, {user.name}! 👋
        </h2>

      
      
        {/* Google ID */}
        <p className="text-gray-400 text-sm">
          🆔 {user.google_id ? user.google_id : user.facebook_id}
        </p>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="mt-4 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>

      </div>
    </div>
  );
};

export default Dashboard;