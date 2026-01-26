import React, { useState } from 'react'
import 'bootstrap'

export default function Q5() {
    const [theme,setTheme]=useState('card');
  return (
    <div className='cards'>
    <div className='card'>
        <h3>Q5. Responsive Card Component
Design a card layout that changes style (color, size, shadow) when hovered or clicked.</h3>
        <div className={theme} onMouseMove={()=>setTheme('card card-hover') }
            onMouseLeave={()=>setTheme('card')}>
            <h2>Card 1</h2>
            <h3>Info 1</h3>
            <h5>Warje</h5>
            <p>Hello From Warje</p>
        </div>
        </div>
        
    </div>
  )
}
