import React, { useState } from 'react'

function ExOne() {

 const [count, setCount] = useState(0);
  // normal code
  function inc() {
    setCount(count+1)
  }

  // function dec() {
  //  if(count>0){
  //    setCount(count-1)
  //  }
  // }

// by id
  // with get id
  // function Counter() {
  //   const newCount = count + 1;
  //   if (newCount <= 5) {
  //     setCount(newCount);
  //     if (newCount === 5) {
  //       document.getElementById('disab').disabled = true;
  //     }
  //   }
  // }


  // with get id
  // function CounterDec() {
  //  const newCount = count - 1;
  //  if (newCount >= 0) {
  //     setCount(newCount);
  //     if (newCount === 4) {
  //       document.getElementById('disab').disabled = false;
  //     }
  //   }
  // }

// useState
  //  function incMe() {
  //   if (count < 5) {
  //     setCount(count + 1);
  //   }
  // }

  // function decMe() {
  //   if (count > 0) {
  //     setCount(count - 1);
  //   }
  // }
  // useState

  return (
    <div>
        <p>count : {count}</p>
       {/* normal  */}
       {/* <button onClick={inc}>click me to dec</button>
       <button onClick={dec}>click me to dec</button> */}

        {/* by id */}
        <button id='disab' onClick={Counter}>Inc</button>
        <button id='disab' onClick={CounterDec}>Dec</button>

        {/* usestate */}
        {/* <button onClick={incMe} disabled={count >= 5}>click me to inc</button>
       <button onClick={decMe}>click me to dec</button>  */}




     
    </div>
  )
}

export default ExOne