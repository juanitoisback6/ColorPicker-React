import { useState } from "react";



export default function ColorPicker (){

const [selectedColor, setSelectedColor] = useState({ hex: null, name: null });
const [focusedIndex, setFocusedIndex] = useState(null);

const colorsi = [
  { name: "Red", hex: "#FF0000" },
  { name: "Green", hex: "#00FF00" },
  { name: "Blue", hex: "#0000FF" },
  { name: "Yellow", hex: "#FFFF00" },
  { name: "Cyan", hex: "#00FFFF" },
  { name: "Magenta", hex: "#FF00FF"},
];

function handleClick (color) { 
setSelectedColor({ hex: color.hex, name: color.name })
}

function handleMouseEnter(color,index){

setSelectedColor({ hex: color, name: null });

 handleFocus(index);

}
function handleMouseLeave (){

  setSelectedColor({ hex: null, name: null });

}

function handleFocus(index){
setFocusedIndex(index);
setSelectedColor({ hex: colorsi[index].hex, name: colorsi[index].name });
}

function handleBlur(){
setFocusedIndex(null);
}

function handleKeyDown(e, indexi){
  

if(e.key === "Tab"){

  setSelectedColor(colorsi[indexi]);
}

 console.log(focusedIndex)
}
          return(

                 <div className="color-picker">
  <h1>Color Picker</h1>
  <div className="color-list">
    {colorsi.map((color, index) => (
      <div
        key={index}
        className={`color-item ${focusedIndex === index ? 'focused' : ''}`}
        style={{ backgroundColor: color.hex }}
        onClick={() => handleClick(color)}
      onMouseEnter={() => handleMouseEnter(color.hex,index)}
        onMouseLeave={handleMouseLeave}
        onFocus={() => handleFocus(index)}
        onBlur={handleBlur}
        onKeyDown={(e) => handleKeyDown(e, index)}
        tabIndex={0}
      >

        {selectedColor.hex === color.hex && (
          <span className="color-code">{selectedColor.name || color.hex }</span>
        )}
        
      </div>
    ))}
  </div>
</div>   
          )
}