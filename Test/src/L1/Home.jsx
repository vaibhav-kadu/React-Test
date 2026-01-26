import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
    const negavite=useNavigate();
  return (   <>

      <div className="ticks"></div>
      <div className="ticks"></div>
      <section id="spacer"></section>
      <div className='container'>

      <button onClick={()=>negavite("/1 ")} >Q1</button>
      <button onClick={()=>negavite("/2 ")} >Q2</button>
      <button onClick={()=>negavite("/3 ")} >Q3</button>
      <button onClick={()=>negavite("/4 ")} >Q4</button>
      <button onClick={()=>negavite("/5 ")} >Q5</button>
      </div>

      
    </>
  )
}
