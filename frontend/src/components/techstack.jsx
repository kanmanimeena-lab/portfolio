import band from "../assests/react.png"
import js from "../assests/js.png"
import tailwind from "../assests/tailwind.png"
import node from "../assests/node js.png"
import mongo from "../assests/mongo.png"
import reduxlo from "../assests/redux.png"
import firebase from "../assests/firebase.png"
import github from "../assests/git.png"

const Techstack = () =>
{


return(
  <>
<div className = "bg-[#FAF7F2] p-5">
  
  <div className = "mb-5">
  <h1 className = "text-[#171C2F] font-bold text-xl">My Tech Stack</h1>
<p className ="text-[#6B7280] text-wrap">Tools & technologies I use to biuld modern web applications</p>
</div>

<div className = "lg:flex lg:flex-row  grid grid-cols-4 justify-between items-center">
<div className = "flex flex-col">
  <img src = {band} alt = "react" className = "w-12"/>
  <p className = "mt-1">React</p>
</div>

<div className = "flex flex-col">
  <img src = {js} alt = "react" className = "w-12"/>
  <p className = "mt-1">JavaScript</p>
</div>

<div className = "flex flex-col">
  <img src = {tailwind} alt = "react" className = "w-12"/>
  <p className = "mt-4">Tailwind CSS</p>
</div>


<div className = "flex flex-col">
  <img src = {node} alt = "react" className = "w-12"/>
  <p className = "mt-1">Node js</p>
</div>

<div className = "flex flex-col">
  <img src = {mongo} alt = "react" className = "w-12"/>
  <p className = "mt-1">Mongo DB</p>
</div>

<div className = "flex flex-col">
  <img src = {reduxlo} alt = "react" className = "w-12"/>
  <p className = "mt-1">Redux</p>
</div>

<div className = "flex flex-col">
  <img src = {firebase} alt = "react" className = "w-12"/>
  <p className = "mt-1">Firebase</p>
</div>

<div className = "flex flex-col">
  <img src = {github} alt = "react" className = "w-12"/>
  <p className = "mt-1">GitHub</p>
</div>
</div>
</div>

  </>
)


}

export default Techstack