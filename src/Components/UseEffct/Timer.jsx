import React, { useEffect, useState } from 'react';

function Timer() {
  const [time, setTime] = useState(0);
  // const [isRunning, setIsRunning] = useState(false);

   const intervalId = setInterval
  (
    function() {
      setTime(time+1);
    }, 1000
   );

  // useEffect(() => {
    
  //   // if (time >= 10){
  //   //    return; // do something
  //   // }

  //   if (!isRunning || time >= 10) {
  //     return
  //   };

  //   const intervalId = setInterval
  // (
  //   function() {
  //     setTime(time+1);
  //   }, 1000
  //  );
  
  //    return function()
  //   { 
  //     clearInterval(intervalId)  //  cleanup the previous timer
  //   };
  // }, [time,isRunning]);

  // function handleStart(){
  //   setTime(0);          // reset time on every start
  //   setIsRunning(true);  // start the timer
  // };

  // function handleStop(){
  //            // reset time on every start
  //   setIsRunning(false);  // start the timer
  // };

  return (
    <div>
      <p>Time: {time} seconds</p>

      {/* <button onClick={handleStart}>
        Start Timer
      </button> */}

       {/* <button onClick={handleStop}>
        Stop Timer
      </button> */}
    </div>
  );
}

export default Timer;
