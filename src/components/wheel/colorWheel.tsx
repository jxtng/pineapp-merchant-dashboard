import { hsvaToHex } from "@uiw/color-convert";
import Wheel from "@uiw/react-color-wheel";
import { useState } from "react";
const ColorWheelComponent = () => {
  const [hsva, setHsva] = useState({ h: 0, s: 100, v: 100, a: 1 });
  const [dragValue, setDragValue] = useState(100);
  const [dragValue2, setDragValue2] = useState(0);


  const handleAlphaChange = (value: string) => {
    const alpha = Number(value) / 100;
    setHsva({ ...hsva, a: alpha });
    setDragValue(Number(value));
  };


  const handleHueChange = (value: string) => {
    const hue = Number(value);
    setHsva({ ...hsva, h: hue });
    setDragValue2(hue);
  };

  return (
    <div>

      <Wheel
        color={hsva}
        onChange={(color) => setHsva({ ...hsva, ...color.hsva })}
      />


      <input
        type="range"
        min="0"
        max="100"
        value={dragValue}
        onChange={(e) => handleAlphaChange(e.target.value)}
        style={{
          background: hsvaToHex({ ...hsva, a: dragValue / 100 }),
        }}
        className="mt-4 w-full"
      />


      <input
        type="range"
        min="0"
        max="360"
        value={dragValue2}
        onChange={(e) => handleHueChange(e.target.value)}
        style={{
          background: hsvaToHex({ ...hsva, h: dragValue2 }),
        }}
        className="mt-4 w-full"
      />
    </div>
  );
};

export default ColorWheelComponent;
