import React from 'react'
import { useState } from 'react'

export default function Q1() {
    const [count,setCount] = useState(0);
    //const [flag, setFlag] = useState(true);

    /*const handelCount=(flag)=>{
        if(flag){
            setCount
        }
    }*/
    
  return (
    <div className='container'>
        <div className='cards'>
            <h3>Q1. Counter with Limits
Create a counter app where users can increment/decrement a number, but restrict it between 0 and 10.</h3>
            <div className='card'>
                <h2> Count is : {count}</h2>
                <button className='btn' onClick={()=>setCount(count<10?count+1:count)}>Increment</button>
                <button className='btn' onClick={()=>setCount(count>0?count-1:count)}>Decrement</button>
            </div>
        </div>
    </div>
  )
}
