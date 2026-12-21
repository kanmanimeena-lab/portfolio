import {useState} from "react"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "../config/firebase";
import {useNavigate} from "react-router-dom"
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";


const Login = () =>
{
const navigate = useNavigate()

  useEffect(()=>{
    window.scrollTo(0,0);
   
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if(user){
        navigate("/")
      }
    })

    return()=>unsubscribe()
  },[navigate])



const [user , setUser] = useState("")
const [userpass , setUserpass] = useState("")
const [error , setError] = useState("")

const funuser = (event)=>
{
setUser(event.target.value)
}

const funpass = (event) =>
{
  setUserpass(event.target.value)
}

const signinhandling = async() =>{

  if(user === "" || userpass === "")
  {
    setError("enter all filled")
    return
  }
try{
  await signInWithEmailAndPassword(auth,user,userpass)
navigate("/")
}

  catch(error){
    console.log(error);
    setError("Invalid username and Password");
  }
}

return(
<div className="bg-[#171C2F] min-h-screen flex flex-col items-center justify-center px-4 py-10">

  <h1 className="text-white text-2xl font-bold mb-8">
    User Login
  </h1>

  <div className="bg-[#FAF7F2] w-full max-w-md p-8 sm:p-10 rounded-xl shadow-xl">

    <h1 className="font-bold text-[#171C2F] text-2xl">
      Welcome Back
    </h1>

    <p className="text-[#9296A3] mt-2">
      Sign in to manage your dashboard.
    </p>

    <form className="mt-8">

      <label className="text-[#293044] font-medium">
        Email
      </label>

      <input value = {user} onChange = {funuser}
        type="email"
        placeholder="Enter your email"
        className="border border-gray-300 cursor-pointer rounded-lg mt-2 p-3 w-full focus:outline-none focus:border-[#F97316]"
      />
  

      <label className="text-[#293044] font-medium block mt-5">
        Password
      </label>

      <input value = {userpass} onChange = {funpass}
        type="password"
        placeholder="Enter your password"
        className="cursor-pointer border border-gray-300 rounded-lg mt-2 p-3 w-full focus:outline-none focus:border-[#F97316]"
      />

      <button onClick = {signinhandling}
        type="button"
        className="bg-[#F97316] text-white font-semibold rounded-lg px-8 py-3 mt-8 w-full hover:bg-[#FB923C] transition"
      >
        Sign In
      </button>
{
error &&
<p className = "text-red-500 text-sm">{error}</p> 

}

    </form>

    <div className="flex items-center gap-4 mt-6">
      <div className="flex-1 border-t border-gray-300"></div>
      <p className="text-[#9296A3] text-sm">OR</p>
      <div className="flex-1 border-t border-gray-300"></div>
    </div>

<button className = "bg-transparent border border-gray-300 rounded w-full py-2 mt-5 cursor-pointer hover:bg-white ">Continue with Google</button>
<p className = "mt-3 text-xs text-center">Don't have an Account?<button onClick = {()=>navigate("/signup")}><span className = "text-[#F97316] font-bold hover:underline"> Sign UP</span></button></p>
  </div>
</div>
  )
}

export default Login