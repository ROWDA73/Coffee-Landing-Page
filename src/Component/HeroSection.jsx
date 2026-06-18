import React from 'react';

const HeroSection = (props) => {
  return (
    <div className="relative flex h-screen w-full overflow-hidden font-serif">
      
      {/* Qaybta Bidix (Light Section) */}
      <div className="flex flex-1 items-center justify-center bg-[#f2f2f2] p-12">
        <div className="max-w-md">
          <h1 className="mb-5 text-6xl font-bold leading-[1.1] text-black">
            {props.title}
          </h1>
          <p className="mb-8 max-w-[350px] text-[#333]">
            {props.description}
          </p>
          <button className="rounded-full bg-black px-8 py-3 font-bold text-white transition hover:opacity-80">
            Get started
          </button>
        </div>
      </div>

      {/* Qaybta Midig (Dark Section) */}
      <div className="flex flex-1 flex-col justify-around bg-black p-12 text-white items-end">
        {/* Card 1 */}
        <div className="max-w-[200px] text-left">
          <h2 className="text-2xl font-bold">{props.card1Num}</h2>
          <img 
            src={props.card1Img} 
            className="my-3 w-full rounded-lg" 
            alt="coffee-1" 
          />
          <p className="text-sm opacity-80">{props.card1Text}</p>
        </div>
        
        {/* Card 2 */}
        <div className="max-w-[200px] text-left">
          <h2 className="text-2xl font-bold">{props.card2Num}</h2>
          <img 
            src={props.card2Img} 
            className="my-3 w-full rounded-lg" 
            alt="coffee-2" 
          />
          <p className="text-sm opacity-80">{props.card2Text}</p>
        </div>
      </div>

      {/* Center Cup (Floating Image) */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 transform">
        <img 
          src={props.mainImg} 
          alt="main-cup" 
          className="w-[500px] drop-shadow-2xl" 
        />
      </div>
    </div>
  );
}

export default HeroSection;