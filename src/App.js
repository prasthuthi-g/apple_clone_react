import React from "react";
import { useState } from "react";
import './App.css';
import Navbar from "./Navbar";
import Hero from "./Hero";
import Latest from "./Latest";
import StoreDifference from "./StoreDifference";
import Help from "./Help";
import Accessories from "./accessories";
import Choice from "./choice";
import Experience from "./experience";
import Savings from "./savings";
import Quick from "./quick";
import Footer from "./footer";

function App(){

  const [active, setActive] = useState("");
  return(
    <>
      <Navbar active ={active} setActive={setActive}/>
      <div className={active ? "main-content-blur" : "main-content"}>
          <Hero />
          <Latest />
          <StoreDifference/>
          <Help/>
          <Accessories/>
          <Choice/>
          <Experience/>
          <Savings/>
          <Quick/>
          <Footer/>


      </div>
    </>
  )
}

export default App;
