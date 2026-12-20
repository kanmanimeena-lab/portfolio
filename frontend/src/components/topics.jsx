import { CodeXml,BookOpenCheck,Layers2,Shell,Tally1 } from "lucide-react";
import work from "../assests/workspace.png"

const Topics = () =>
{




  return(
    <>
      <div>
        <img src = {work} alt = "banner" className = "object-contain" />
        </div>
  
   <div className="bg-[#ededee] p-5 grid grid-cols-2 lg:flex flex-row justify-between gap-6 lg:gap-4 items-center">
     
      <div className = "flex flex-row items-center gap-2 lg:mx-5">
       <CodeXml size={28} color="#F97316" />
      <div>
      <p className = "font-bold">5+</p>
      <p className = "text-sm text-[#6B7280]">Projects Completed</p>
      </div>
      </div>
   
   <Tally1 size = {32} color="gray" className = "lg:block hidden"/>

       <div className = "flex flex-row items-center gap-2">
       <BookOpenCheck size={28} color="#F97316" />
      <div>
      <p className = "font-bold">Blog</p>
      <p className = "text-sm text-[#6B7280]">Technical Articles</p>
      </div>
      </div>

        <Tally1 size = {32} color="gray" className = "lg:block hidden"/>

       <div className = "flex flex-row items-center gap-2">
       <Layers2 size={28} color="#F97316" />
      <div>
      <p className = "font-bold">Full-Stack</p>
      <p className = "text-sm text-[#6B7280]">React &#183; Node &#183; MongoDB</p>
      </div>
      </div>

        <Tally1 size = {32} color="gray" className = "lg:block hidden"/>

       <div className = "flex flex-row items-center gap-2 lg:mx-10">
       <Shell size={28} color="#F97316" />
      <div>
      <p className = "font-bold ">Learning</p>
      <p className = "text-sm text-[#6B7280]">AI&#183;Firebase</p>
      </div>
      </div>

    </div>
    </>
  )
}
export default Topics