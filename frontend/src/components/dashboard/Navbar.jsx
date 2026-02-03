import React from "react";
import { useAuth } from "../../context/authContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  return (
    <div className="bg-teal-600 text-white h-12 flex items-center justify-between px-5">
      <p>Welcome {user.name}</p>
      <button
        className="py-1 px-4 bg-teal-700 hover:bg-teal-800"
        onClick={logout}
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
