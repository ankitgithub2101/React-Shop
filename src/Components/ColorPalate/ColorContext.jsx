import React, { createContext, useState } from "react";

const ColorContext = createContext();

function ColorProvider({ children }) {
  const [color, setColor] = useState("white"); // default white color
  const [selectedColor, setSelectedColor] = useState("white");

  const changeColor = (newColor) => {
    setColor(newColor);
    setSelectedColor(newColor);
  };

  return (
    <ColorContext.Provider value={{ color, selectedColor, changeColor }}>
      {children}
    </ColorContext.Provider>
  );
}

export default ColorProvider
export {ColorContext};
