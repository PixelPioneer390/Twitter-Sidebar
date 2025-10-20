import React from "react";

const Sidebar = ({ data }) => {
  return (
    <div className="flex flex-col h-screen w-[250px] px-4 py-6 border-r border-gray-200">
     
      <div className="text-2xl font-bold mb-3 text-blue-400">
        <img src="https://www.freeiconspng.com/uploads/logo-twitter-icon-symbol-0.png" className="w-10 h-10" alt="" />
      </div>
      <div className="flex flex-col space-y-3">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex items-center space-x-4 p-2 hover:bg-sky-400 hover:text-white rounded-full cursor-pointer transition-all duration-200"
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-[17px] font-semibold">{item.title}</span>
          </div>
        ))}
      </div>
      <button className="mt-auto bg-sky-500 text-white font-semibold py-2 rounded-full hover:bg-sky-600 transition">
        Tweet
      </button>
    </div>
  );
};

export default Sidebar;
