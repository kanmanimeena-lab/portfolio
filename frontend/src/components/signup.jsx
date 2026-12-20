import {useState} from "react"
import {useNavigate} from "react-router-dom"
import {createUserWithEmailAndPassword} from"firebase/auth"
import { auth } from "../config/firebase";



const Signup = () =>
{

  const navigate = useNavigate();

const [email, setEmail] = useState("")
const [pass, setPass] = useState("")
const [confirm , setConfirm] = useState("")
const [passerror, setpassError] = useState("")
const [confirmerror , setconfirmError] = useState("")

const funemail = (event) =>
{
setEmail(event.target.value)
}

const funpass = (event) =>
{
  setPass(event.target.value)
}

const funconfirm = (event) =>
{
  setConfirm(event.target.value)
}



{/*----------------*/}

const createhandling = () => {

  setpassError("");
  setconfirmError("");

  if(email === "" || pass === "" || confirm === ""){
    setpassError("Please fill all the fields");
    return;
  }

  if(pass.length < 6){
    setpassError("Password must be at least 6 characters");
    return;
  }

  if(pass !== confirm){
    setconfirmError("Passwords don't match");
    return;
  }

  createUserWithEmailAndPassword(auth,email,pass)
  .then((res)=>console.log(res))
  .catch((error)=>console.log(error))

  console.log("All fields are filled correctly");

  navigate("/login");
}



  return(
    <>

<div className="bg-[#171C2F] min-h-screen flex flex-col items-center justify-center px-4 py-10">

  <h1 className="text-white text-2xl font-bold mb-8">
    Create Account
  </h1>
  
   <div className="bg-[#FAF7F2] w-full max-w-md p-8 sm:p-10 rounded-xl shadow-xl">
 <form className="mt-8">

      
        <label className="text-[#293044] font-medium block mt-5">
        Email Address
      </label>

      <input value = {email} onChange = {funemail}
        type="email"
        placeholder="Enter your email"
        className="cursor-pointer border border-gray-300 rounded-lg mt-2 p-3 w-full focus:outline-none focus:border-[#F97316]"
      />
  

      <label className="text-[#293044] font-medium block mt-5">
        Password
      </label>

      <input value = {pass} onChange = {funpass}
        type="password"
        placeholder="Enter your password"
        className="cursor-pointer border border-gray-300 rounded-lg mt-2 p-3 w-full focus:outline-none focus:border-[#F97316]"
      />
  {
passerror && (<p className = "text-red-500 text-sm">{passerror}</p>)
}

 
      <label className="text-[#293044] font-medium block mt-5">
        Confirm Password
      </label>

      <input value = {confirm} onChange = {funconfirm}
        type="password"
        placeholder="Confirm your password"
        className="cursor-pointer border border-gray-300 rounded-lg mt-2 p-3 w-full focus:outline-none focus:border-[#F97316]"
      />
  {
confirmerror && (<p className = "text-red-500 text-sm">{confirmerror}</p>)
}
      <button onClick = {createhandling}
        type="button"
        className="bg-[#F97316] text-white font-semibold rounded-lg px-8 py-3 mt-8 w-full hover:bg-[#FB923C] transition"
      >
        Create Account
      </button>

<p className = "mt-3 text-xs text-center">Already have an account?<button onClick = {()=> navigate("/login")}><span className = "text-[#F97316] font-bold hover:underline"> Sign In</span></button></p>
    </form>
</div>

</div>
  </>
  )
}

export default Signup