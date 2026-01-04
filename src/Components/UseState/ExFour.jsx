import React, { useState } from 'react'

function ExFour() {
  const [name, setName] = useState("");
    

  // const handleNameChange = (s) => {
  //   setName(s.target.value);
  // };

  return (
    <div>
      <h1>example three</h1>
    <p>Name: {name}</p>

    {/* normal function */}
    {/* <input type="text" placeholder="Name" onKeyUp={handleNameChange}/> */}
    {/* arrow function */}
    <input type="text" placeholder="Name" onKeyUp={(s)=>setName(s.target.value)}/>

   
  </div>
  )
}

export default ExFour