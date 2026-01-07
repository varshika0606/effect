import React, { useEffect, useState } from 'react'

function TimerApp() {
   //state to store the seconds
   const [seconds,setSeconds] = useState(0);
   // State to check whether the timer is running or not
   const [running,setRunning] = useState(false);
   //useEffect runs when running is true
   useEffect(() =>{
    let timer;
    // if running is true
    if(running){
        timer = setInterval(() => {
           setSeconds( prev => prev + 1);
        },1000);  //Each 1 second it will execute
    } return () => clearInterval(timer)
   }, [running]
);
  return (
    <div>
        <h2>Timer Application</h2>
        <p>0 seconds</p>
        <button onClick={() => setRunning(true) }>Start</button>
        <button onClick={() => setRunning(false) }>Stop</button>
        <button onClick={() => setRunning(0) }>Reset</button>
    </div>
  )
}

export default TimerApp