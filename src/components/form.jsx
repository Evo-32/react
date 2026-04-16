import { useState } from "react"

export default function Form(){
    const [name,setName] = useState({firstName: '', lastName: ''})
    
    function handleSubmit(e){
        e.preventDefault();
        console.log(name)
    }

    return(
        <div className="p-7">
            {name.firstName} - {name.lastName}
            <form className=" flex flex-col space-y-5">
                <input 
                // onChange={function demo(e){
                //     return handleChange(e)
                // }}
                onChange = {(e) => setName({...name, firstName:e.target.value})}
                 className="border border-gray-500 rounded-sm" type="text"  value = {name.firstName}/>

                 <input  className="border border-gray-500 rounded-sm"
                  type="text" onChange = {(e) => setName({...name, lastName:e.target.value})}  value = {name.lastName}/>

                  <button className="border border-gray-500 rounded-sm" onClick={(e) => handleSubmit(e)}>Add</button>
            </form>
        </div>
    )
}