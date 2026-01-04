import React, { useState } from 'react'

function ExThree() {
    const [data,setData] = useState(false);

     // normal function
    // function getData(){
    //     setData(true)
    // }

    // function hideData(){
    //     setData(false)
    // }

  return (
     <div>
        {data && <p>hello i am devops</p>} 

        {/* arrow function */}
        <button className='bg-purple-900' onClick={()=>setData(true)}> Click me to show</button>
        <button className='bg-red-600' onClick={()=>setData(false)}>click me to hide</button>

        {/* normal function */}
        {/* <button onClick={getData}>click me show</button>
        <button onClick={hideData}>click me hide</button> */}

    </div>
  )
}

export default ExThree