import React, { useState } from 'react'

export default function Q2() {

    const [show,setShow]=useState(false);
  return (
    <div className='container'>
        <div className='cards'>
            <div className='card'>
                <h3>2.Toggle Visibility
Build a component that shows/hides a paragraph when a button is clicked.</h3>
                <button onClick={()=>setShow(!show)}>{show ? "Hide Message" : "Show Message"}</button>
                {show && <p>Hello Sir, I am vaibhav Kadu React Developer</p>}
            </div>
        </div>
    </div>
  )
}
