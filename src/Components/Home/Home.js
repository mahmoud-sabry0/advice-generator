// import React, { useState, useEffect } from "react";
import HomeHook from "../HomeHook/HomeHook";
import img1 from "../img/pattern-divider-mobile.svg"
import img2 from "../img/icon-dice.svg"
function Home() {

const [advice,adviceId,fetchAdvice]=HomeHook()
  return (
    <div className="container">
      <div className="card">
        <p className="advice-id">ADVICE #{adviceId}</p>
        <h1 className="advice-text">“{advice}”</h1>

        <div className="divide"><img src={img1}  alt=""/></div>

        <button className="btn" onClick={fetchAdvice}>
          <img src={img2}  alt=""/>
        </button>
      </div>
    </div>
  );
}

export default Home;