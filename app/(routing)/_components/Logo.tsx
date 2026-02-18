import React from 'react';

const Logo = () => {
  return (
    <div className="flex items-center gap-3 font-sans p-2">
      {/* Icon Section */}
      <div className="relative flex items-center justify-center">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main Book/Digital Shape */}
          <path
            d="M4 19.5V5C4 3.89543 4.89543 3 6 3H20V17H6C4.89543 17 4 17.8954 4 19.5Z"
            stroke="#7D41E1"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* E-learning Lightning/Flex Bolt */}
          <path
            d="M13 7L9 11H15L11 15"
            stroke="#7D41E1"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 19.5C4 20.3284 4.67157 21 5.5 21H20"
            stroke="#7D41E1"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Text Section */}
      <div className="flex flex-col justify-center border-l-2 border-[#7D41E1]/20 pl-3">
        <h1 className="text-2xl font-black tracking-tight text-[#7D41E1] leading-none uppercase">
          Ahmed
        </h1>
        <p className="text-[10px] font-bold tracking-[0.3em] text-[#7D41E1]/80 leading-none mt-1 uppercase">
          E-Learning
        </p>
      </div>
    </div>
  );
};

export default Logo;