import React from "react";
import { useSelector,useDispatch } from "react-redux";

function App(){
    const count=useSelector((state)=>state.count)
    const message=useSelector((state)=>state.message)
    const dispatch=useDispatch();

    return(
        <div>
            <h2>{message}</h2>
            <h1>Count {count}</h1>

            <button onClick={()=>dispatch({type:"INCREMENT"})}>+</button>
            <button onClick={()=>dispatch({type:"DECREMENT"})}>-</button>
        </div>
    )
}
export default App