import React, { useEffect, useState } from "react";
import "./useEffectDemo.css";
export default function useEffectDemo() {
  const [bgColor, setBgColor] = useState("black");
  const [color, setColor] = useState("white");
  //The below code is not possible because reactjs executes line by line code, now the below 2 lines trying to select something which is never declared beform the use. so it is giving error. to handle such errors we need to use useEffect() hook. This hook executes just before the mounting of the react fragment to the DOM. so till the mounting happens the below code gets executed or compiled so we can run the below codes.
  // document.querySelector('color').style.color = color;
  // document.querySelector('.bg-color').style.backgroundColor = bgColor;

  useEffect(() => {
    document.querySelector(".color").style.color = color;
    document.querySelector(".bg-color").style.backgroundColor = bgColor;
  }, [bgColor, color]);
  function handleColorChange(event) {
    setColor(event.target.value);
  }
  function handleBgColorChange(event) {
    setBgColor(event.target.value);
  }
  return (
    <div>
      <h1>Use Effect Demo</h1>
      <div className="themeSetter-container">
        <div>
          <label htmlFor="select">Change Background Color </label>
          <select
            name="bgColor-changer"
            id="bgColor-changer"
            // value={bgColor}
            onChange={handleBgColorChange}
          >
            <option value="black" selected>
              Choose BG Color
            </option>
            <option value="red">Red</option>
            <option value="green">Green</option>
            <option value="blue">Blue</option>
            <option value="pink">Pink</option>
          </select>
        </div>
        <div>
          <label htmlFor="select">Change Color </label>
          <select
            name="color-changer"
            id="color-changer"
            value={color}
            onChange={handleColorChange}
          >
            <option value="white" disabled>
              Choose your Color
            </option>
            <option value="red"> Red </option>
            <option value="green"> Green </option>
            <option value="blue"> Blue </option>
            <option value="pink"> Pink </option>
          </select>
        </div>
      </div>
      <div className="results-container">
        <h1>your changes can be seen here...</h1>
        <div className="colorbox-container">
          <div
            className="colorbox bg-color"
            // style={{ backgroundColor: bgColor, color: color }}
          >
            Bg color
          </div>
          <div className="colorbox color" 
          // style={{ color: color }}
          >
            Color
          </div>
        </div>
      </div>
      <hr />
    </div>
  );
}
