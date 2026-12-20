import { auth } from "../config/firebase";
import {Link} from "react-router-dom"
import { useEffect,useState } from "react";
import { signOut } from "firebase/auth";
import {useNavigate} from "react-router-dom"


const Navbar = () =>{

  const navigate = useNavigate()
  const [log, setLog] = useState(false)

  useEffect(()=>{
auth.onAuthStateChanged((user)=>{
if(user)
{
  setLog(true)
  console.log("User Logged In")
}else{
  setLog(false)
  console.log("User Logged Out")
}

})
    
  },[])

  const logouthandling = async () => {
  try {
    await signOut(auth);
    navigate("/login");
  } catch (error) {
    console.log("Logout error:", error);
  }
};

return(



<div className="flex flex-wrap justify-between items-center p-4 gap-4 bg-[#171C2F]">

  <p className="text-white font-bold text-xl">
    Name
  </p>

  <div className="flex gap-4 sm:gap-8">
    <Link to = {"/"} className="text-white cursor-pointer hover:text-[#FB923C] font-bold">
      Home
    </Link>

    <p className="text-white cursor-pointer hover:text-[#FB923C] font-bold">
      Projects
    </p>

    <Link to = {"/blog"} className="text-white cursor-pointer hover:text-[#FB923C] font-bold">
      Blogs
    </Link>
  </div>

  {
  log ?  <button onClick = {logouthandling} 
  className="text-white bg-[#F97316] rounded px-4 py-2 hover:bg-[#FB923C] transition-transform duration-300 hover:scale-105">
    Logout
  </button> : 
  
  <button onClick = {()=>navigate("/login")}
  className="text-white bg-[#F97316] rounded px-4 py-2 hover:bg-[#FB923C] transition-transform duration-300 hover:scale-105">
    Login
  </button>
  }
</div>
)
}

export default Navbar