
import { auth } from "../config/firebase";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";

const Navbar = () => {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  // Check Firebase login status
  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        console.log("User Logged In");
      } else {
        setUser(null);
        console.log("User Logged Out");
      }
    });

    return () => unsubscribe();

  }, []);

  // Logout handling
  const logouthandling = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  return (

    <div className="flex flex-wrap justify-between items-center p-4 gap-4 bg-[#171C2F]">

      {/* Display email or Guest */}
      <p className="text-white font-bold text-sm">
        {user ? user.email : ""}
      </p>

      <div className="flex gap-4 sm:gap-8">

        <Link
          to="/"
          className="text-white cursor-pointer hover:text-[#FB923C] font-bold"
        >
          Home
        </Link>

        <p className="text-white cursor-pointer hover:text-[#FB923C] font-bold">
          Projects
        </p>

        <Link
          to="/blog"
          className="text-white cursor-pointer hover:text-[#FB923C] font-bold"
        >
          Blogs
        </Link>

      </div>

      {/* Login / Logout button */}
      {
        user ?

          <button
            onClick={logouthandling}
            className="text-white bg-[#F97316] rounded px-4 py-2 hover:bg-[#FB923C] transition-transform duration-300 hover:scale-105"
          >
            Logout
          </button>

          :

          <button
            onClick={() => navigate("/login")}
            className="text-white bg-[#F97316] rounded px-4 py-2 hover:bg-[#FB923C] transition-transform duration-300 hover:scale-105"
          >
            Login
          </button>
      }

    </div>
  );
};

export default Navbar;
