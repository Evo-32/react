import { useState } from "react";

export default function In(){
    const [text,setText] = useState('')

    function handlecharacters(e){
        setText(e.target.value)
    }

    return(
        <div className="p-7">
        <textarea input type ='text'  className="border border-gray-400" onChange={(e)=>handlecharacters(e)}/>
        <p>Character are :{text.length}</p>
        </div>
    )
}