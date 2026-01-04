import React, { useState } from 'react'

function Greatest() {
    const [num1, setNum1] = useState(""); // first number
    const [num2, setNum2] = useState(""); // second number
    const [num3, setNum3] = useState(""); // third number
    const [greatest, setGreatest] = useState(null);
  
    // to find greatest of three numbers
    const findGreatest = () => {
      const a = Number(num1); // convert to number, default to 0 Number bcoz input accept string
      const b = Number(num2);
      const c = Number(num3);
  
      let max;
  
    if (a === b && b === c) {
    setGreatest("All numbers are equal");
  } else {
    
    if (a >= b && a >= c) {
      max = a;
    } else if (b >= a && b >= c) {
      max = b;
    } else {
      max = c;
    }

    setGreatest(`The greatest number is: ${max}`);
  }

    //   const max = Math.max(a, b, c);
    //   setGreatest(max); // Update the greatest number
    };

    function Fnum1(a){
      setNum1(a.target.value)
    }

     function Fnum2(b){
      setNum2(b.target.value)
    }

     function Fnum3(c){
      setNum3(c.target.value)
    }
    return (
        <div>
          <h2>Find the Greatest of Three Numbers</h2>
          <div>
            <label>
              Number 1:
              <input type="number"  onChange={Fnum1} // update num1 state
                />
            </label>
          </div>
          <div>
            <label>
              Number 2:
              <input type="number" onChange={Fnum2} // Update num2 state
              />
            </label>
          </div>
          <div>
            <label>
              Number 3:
              <input type="number" onChange={Fnum3} // Update num3 state
              />
            </label>
          </div>
          <button onClick={findGreatest}>Find Greatest</button>
          {greatest !== null && <p>The greatest number is: {greatest}</p>}
        </div>
      );
}

export default Greatest;

// 2player---
// player1 = 'stone'
// player= 'stone'
// tie

// player 1 ='stone'
// player 2 ='paper'

// player 1 = 'stone'
// player 2 = 'scissor'