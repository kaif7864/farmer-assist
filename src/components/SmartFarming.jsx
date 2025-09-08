import React from "react";

const SmartFarming = () => {
  return (
    <div className="absolute inset-0 opacity-10">
      {/* Circle 1 */}
      <div className="absolute top-10 left-10 w-32 h-32 border-2 border-white rounded-full animate-pulse"></div>
      
      {/* Circle 2 */}
      <div className="absolute top-20 right-20 w-24 h-24 border-2 border-white rounded-full animate-bounce"></div>
      
      {/* Circle 3 */}
      <div className="absolute bottom-20 left-20 w-20 h-20 border-2 border-white rounded-full animate-ping"></div>
      
      {/* Circle 4 */}
      <div className="absolute bottom-10 right-10 w-28 h-28 border-2 border-white rounded-full animate-pulse"></div>
      
      {/* Small dots with delay */}
      <div
        className="absolute top-1/4 left-1/4 w-4 h-4 bg-white rounded-full animate-bounce"
        style={{ animationDelay: "0.5s" }}
      ></div>
      
      <div
        className="absolute top-1/3 right-1/3 w-3 h-3 bg-white rounded-full animate-ping"
        style={{ animationDelay: "1s" }}
      ></div>
      
      <div
        className="absolute bottom-1/4 left-1/3 w-5 h-5 bg-white rounded-full animate-pulse"
        style={{ animationDelay: "1.5s" }}
      ></div>
      
      <div
        className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-white rounded-full animate-bounce"
        style={{ animationDelay: "2s" }}
      ></div>
    </div>
  );
};

export default SmartFarming;
