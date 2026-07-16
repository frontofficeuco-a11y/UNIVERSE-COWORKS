import React from "react";

interface LogoProps {
  mode?: "full" | "horizontal" | "icon";
  size?: "sm" | "md" | "lg" | "xl";
  light?: boolean;
}

export default function Logo({ mode = "full", size = "md", light = false }: LogoProps) {
  // Brand Colors
  // Blue: #0B2A5B (or white if light mode requested)
  // Teal: #01B29A
  // Gold: #F59E0B

  const textColor = light ? "text-white" : "text-[#0B2A5B]";
  const subTextColor = light ? "text-slate-200" : "text-slate-800";
  const ringColor = "#EAB308"; // Warm gold

  // Size mappings
  const uSizes = {
    sm: "w-6 h-6",
    md: "w-9 h-9",
    lg: "w-14 h-14",
    xl: "w-20 h-20"
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl",
    xl: "text-5xl"
  };

  const coWorksSizes = {
    sm: "text-[9px] tracking-[0.2em] mt-0.5",
    md: "text-xs tracking-[0.25em] mt-1",
    lg: "text-lg tracking-[0.3em] mt-1.5",
    xl: "text-xl tracking-[0.35em] mt-2"
  };

  const spaceToGrowSizes = {
    sm: "text-[7px] tracking-wider mt-0.5",
    md: "text-[10px] tracking-widest mt-1",
    lg: "text-xs tracking-widest mt-1.5",
    xl: "text-sm tracking-widest mt-2"
  };

  // Leafy U Icon
  const LeafyU = () => (
    <svg 
      className={`${uSizes[size]} shrink-0 inline-block align-middle`} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00CCA8" />
          <stop offset="100%" stopColor="#01B29A" />
        </linearGradient>
      </defs>
      {/* Left Leaf forming the left side of the U */}
      <path 
        d="M 48 82 C 26 82 13 65 13 43 C 13 25 24 13 37 13 C 37 30 28 47 48 64 C 48 64 48 82 48 82 Z" 
        fill="url(#leafGrad)" 
      />
      {/* Left Leaf White Inner Vein */}
      <path 
        d="M 37 13 C 32 30 33 46 48 62" 
        stroke="white" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        opacity="0.35" 
      />
      
      {/* Right Leaf forming the right side of the U */}
      <path 
        d="M 52 82 C 74 82 87 65 87 43 C 87 25 76 13 63 13 C 63 30 72 47 52 64 C 52 64 52 82 52 82 Z" 
        fill="url(#leafGrad)" 
      />
      {/* Right Leaf White Inner Vein */}
      <path 
        d="M 63 13 C 68 30 67 46 52 62" 
        stroke="white" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        opacity="0.35" 
      />
    </svg>
  );

  // Saturn Planet Component to replace the dot over the letter 'i'
  const SaturnDot = () => {
    const planetSize = size === "sm" ? "w-4 h-4 -top-1.5" : size === "md" ? "w-6 h-6 -top-2.5" : size === "lg" ? "w-10 h-10 -top-4" : "w-14 h-14 -top-6";
    return (
      <span className={`absolute ${planetSize} left-1/2 -translate-x-[45%] select-none pointer-events-none`}>
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Orbiting tiny dust stars */}
          <circle cx="8" cy="14" r="1" fill={ringColor} />
          <circle cx="32" cy="24" r="1.2" fill={ringColor} />
          <circle cx="28" cy="9" r="0.8" fill={ringColor} />
          
          {/* Back half of the ring (drawn behind the planet sphere for 3D effect) */}
          <path 
            d="M 6 22 C 6 16, 34 16, 34 22" 
            stroke={ringColor} 
            strokeWidth="2.2" 
            fill="none" 
            strokeLinecap="round" 
          />
          
          {/* Main Planet Sphere */}
          <circle cx="20" cy="22" r="6.5" fill={light ? "#0B2A5B" : "#0A2E70"} stroke={light ? "white" : "none"} strokeWidth="1" />
          
          {/* Front half of the ring (drawn on top of the planet) */}
          <path 
            d="M 34 22 C 34 28, 6 28, 6 22" 
            stroke={ringColor} 
            strokeWidth="2.2" 
            fill="none" 
            strokeLinecap="round" 
          />
        </svg>
      </span>
    );
  };

  if (mode === "icon") {
    return <LeafyU />;
  }

  if (mode === "horizontal") {
    return (
      <div className="flex items-center gap-2 select-none" id="logo-horizontal">
        <LeafyU />
        <div className="flex flex-col justify-center leading-none">
          <div className="flex items-end font-sans font-extrabold text-slate-900 text-base sm:text-lg tracking-tight">
            <span className={`${textColor} lowercase font-black`}>
              n
              <span className="relative inline-block mx-[1px]">
                ı
                <SaturnDot />
              </span>
              verse
            </span>
            <span className="text-slate-400 font-normal text-xs ml-1.5 uppercase font-mono tracking-widest border-l border-slate-200 pl-1.5">
              Coworks
            </span>
          </div>
          <span className="text-[9px] font-bold tracking-wider text-[#01B29A] uppercase mt-0.5">
            Space to grow
          </span>
        </div>
      </div>
    );
  }

  // DEFAULT: stacked full logo matching screenshot
  return (
    <div className="flex flex-col items-center text-center select-none" id="logo-full">
      {/* "universe" wordmark with Leafy U and Saturn Dot over dotless i */}
      <div className="flex items-center justify-center font-sans">
        <LeafyU />
        <span className={`font-black tracking-tighter ${textSizes[size]} ${textColor} lowercase ml-1 leading-none flex items-center`}>
          n
          <span className="relative inline-block mx-[1px]">
            ı
            <SaturnDot />
          </span>
          verse
        </span>
      </div>

      {/* "CO-WORKS" serif subtitle with spacious tracking */}
      <div 
        className={`font-serif font-semibold text-center uppercase ${coWorksSizes[size]} ${subTextColor}`}
        style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
      >
        CO-WORKS
      </div>

      {/* "Space to grow" clean teal subtitle */}
      <div className={`font-sans font-bold text-center text-[#01B29A] ${spaceToGrowSizes[size]}`}>
        Space to grow
      </div>
    </div>
  );
}
