import Welcome from "./welcome";
import Code from "./code";

function Conditional(){
    const display = true;
    // if(display){
    //     return (
    //     <div className="p-5">
    //         {/* <h3>This a conditional rendering</h3> */}
    //     </div>
    //      <Welcome/>
    //     )
    // }else{
    //     return(
    //         <div  className="p-5">
    //             <h3>Code everyday</h3>
    //         </div>
    //         <Code/>
    //     )
    // }
    let message;
    if(display){
        message = <h2>This is message one</h2>
    }else{
        message = <h2>This message two</h2>
    }
    return message
}
export default Conditional