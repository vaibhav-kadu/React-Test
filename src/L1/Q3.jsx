import React, { useState } from 'react'

export default function Q3() {
    const [text,setText]=useState("");
  return (
    <div className='container'>
        <div className='cards'>
            <div className='card'>
                <h3>Q3. Character Counter
Create a textarea that displays the number of characters typed in real time.</h3>
                <textarea 
                    value={text} 
                    placeholder='Input Text' 
                    onChange={(e)=>setText(e.target.value)}/>
                <p>Character Count: {text.length}</p>
            </div>
        </div>
    </div>
  )
}
