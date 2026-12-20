import banner from "../assests/banner.png"

const Banner = () =>{



  return(
    <>
  <div className="mx-10 flex flex-row items-center gap-6 lg:min-h-[500px]">
    
    <div className="flex flex-col gap-4 justify-center max-w-lg">
      <p className="text-white font-bold lg:text-4xl text-xl">Hi, Name</p>
    
      <p className="text-[#F97316] font-bold text-2xl">
        Full-Stack Developer
      </p>
    
      <p className="text-white leading-relaxed">
        I build responsive, user-friendly web applications using
        React, Node.js and modern web technologies.
      </p>
    </div>

 <div className="flex-1 flex justify-center items-center">
  <img
    src={banner}
    alt="Developer workspace"
    className="w-full max-w-2xl max-h-[420px] object-contain"
  />
</div>
    
    </div>
    </>
  )
}

export default Banner