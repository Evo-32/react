import { useState } from "react"

export default function Counter(){
    const [count,setCount] = useState(0)
    const [incrementBy,setIncrementBy] = useState(1)

    function increment(){
            setCount(count+incrementBy)
    }
    function decrement(){
            setCount(count- 1)
    }

    
    function increaseIncrement(){
            setIncrementBy(incrementBy+1)
    }

    return (
        <div className="p-7">
        <h1 className="py-2">Count value is: {count}</h1>
        <button onClick={increment} className="p-2 bg-gray-400 rounded-md">Increment</button>
        <button onClick={decrement} className="p-2 bg-gray-400 rounded-md">Decrement</button>

        <h1 className="py-2">We are incrementing the value by: {incrementBy}</h1>
        <button onClick={increaseIncrement} className="p-2 bg-gray-400 rounded-md">Increment</button>


        </div>
    )
}