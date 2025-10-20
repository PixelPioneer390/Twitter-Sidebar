import React from "react";
import Sidebar from "./components/Sidebar";
import { twitterdata } from "./data/twitter";

const App = () => {
  return (
    <div className="flex">
      <Sidebar data={twitterdata} />
    </div>
  );
};

export default App;
