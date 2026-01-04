import React, { useReducer } from 'react'
// basic example
// step 3
const initalState = 0;
const reducer=(state,action)=>{
    switch (action) {
       case "Inc":
        return state+1

        case "Dec":
            return state -1

            default :
            return state
    }
}

const Ex1 = () => {
  // syntax
  // const [count,dispatch] = useReducer(reducer,initalState)

  // step 2
   const [count,dispatch]= useReducer(reducer,initalState);
  return (
    <div>
      {/* step 4 */}
      <p>count : {count}</p>

      {/* step 1 */}
      {/* <button>inc</button>
      <button>dec</button> */}

       {/* step 4  */}
      <button onClick={()=>dispatch("Inc")}>Add me</button>
      <button onClick={()=>dispatch("Dec")}>Del me</button>
    </div>
  )
}

export default Ex1
