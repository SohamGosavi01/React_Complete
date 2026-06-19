import { useState } from "react";

function CounterApp(){

    const number = 20;
    const [number, setNumber ] = useState(10);

    //console.log(number)
    //console.log(setNumber)

    function increaseNumber(){
        setNumber(number + 1);
    };
    
    function decreaseNumber(){
        if(number > 0){
        setNumber(number - 1);
        }else{
            resetNumber()
        }
    };

      function resetNumber(){
        console.log("Check if it comes in this function after 0")
    setNumber(10);
    };

    return(
        <>
        <h1>This is a counter App</h1>
        <h2>Number: {number}</h2>
        <button onClick={increaseNumber}>Increase</button>
        <button onClick={decreaseNumber}>Decrease</button>
        <button onClick={resetNumber}>Reset</button>
        </>
    )
}




export default CounterApp;