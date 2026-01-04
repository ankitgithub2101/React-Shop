import React, { useState } from 'react'

function ExTwo() {
    const [visible, setIsVisible] = useState(false);

     // normal function
    function toggleVisibility() {
      setIsVisible(!visible);
    }
  return (
     <div>
    <h1>example two</h1>

    {visible && <p>This is a secret message!</p>}
    {/* normal function */}
    <button className='bg-amber-500' onClick={toggleVisibility}>
       {visible ? 'hide' : 'show'} Message 
    </button>

    {/* arrow function */}
    <button onClick={()=>setIsVisible(!visible)}> {visible ? 'hide' : 'show'} Message </button>
  </div>
  )
}

export default ExTwo