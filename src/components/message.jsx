export default function Message(){

    function handleClick(){
        console.log('Button clicked')
    }

    return (
        <div className="p-7">
        <button onClick= {handleClick} className="bg-blue-500 rounded-sm p-2">Click here to see a message</button>
        </div>
    );
}
 
