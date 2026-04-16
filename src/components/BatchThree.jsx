import React, { useState } from 'react';

function BatchThree() {
// these are initialColors: ['gray','gray','gray','gray','gray']
 const initialColors = Array(5).fill('gray');  
 const [buttonColors, setButtonColors] = useState(initialColors);

 const handleClick = (index) => {
    const newColor = [...buttonColors]
    newColor[index] = 'blue' 
    setButtonColors(newColor)
    }
 
 return (
   <div>
     {buttonColors.map((color, index) => (
       <button
         key={index}
         style={{ backgroundColor: color, padding: '10px', margin: '5px', border: 'none' }}
         onClick={() => handleClick(index)}
       >
         Button {index + 1}
       </button>
     ))}
   </div>
	);
}

export default BatchThree;

