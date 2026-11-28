import React from "react";
import Card from "./components/card";
import Navbar from "./components/navbar";
import Article from "./components/Article";

const App = () => {
  return (
    <div>
      <Navbar />
      <Navbar />
      <Navbar />

      <Article />
      <Article />
      <Article />

      <Card />

      <Card />
      <Card />
      <Card />
    </div>
  );
};

export default App;
