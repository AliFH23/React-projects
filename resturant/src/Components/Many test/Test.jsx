import { useState } from "react";
function Test(){
    const [number,setNumber]=useState(0);
    let name = "Ali";
    const handleAdd = () => {
        setNumber((c) => c + 4);
    }
    return(
        <>
        <h1>this is text </h1>
        <p>your number : {number}</p>
        <br />
        <button  
        onClick={handleAdd}> + 
        </button>
        <br />
        <button  
        onClick={()=>{setNumber((c) => c + 8);}}> + 
        </button>
        <button onClick={()=>{setNumber((c) => c - 1);}}>
                -
        </button>
        
        <button onClick={()=>{setNumber((0));}}>
                Reset
        </button>
        </>
    );

    
}


export default Test;