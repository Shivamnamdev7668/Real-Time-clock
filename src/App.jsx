import React, { useEffect, useState } from 'react'

import './App.css'

const App = () => {

  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const[text,setText]= useState("hel");


  useEffect(() => {
    window.setTimeout(() => {
      setTime(new Date().toLocaleTimeString())
    }, 1000);
  });
  return (
    <>
      <div className="main">
        <div className="frame">
          <h1>REAL TIME CLOCK</h1>
          <p>{time}</p>

          <div> <input type="text" placeholder='Enter Your Text...' value={text} onChange={(e)=>{
            setText(e.target.value)
          }} /></div>
        <div className='button'>  <button>{text.length}</button> <p>charactor</p></div>
        </div>
       
         
         


      </div>
    </>




  )
}

export default App
