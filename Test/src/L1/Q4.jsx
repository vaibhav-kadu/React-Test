import React, { useContext, useState } from 'react'

import '../assets/Q4.css'

export default function Q4() {
    const [theme,setTheme]=useState(false);
  return (
    <div className={theme ? "card" : "light container-Light"}>
        <div className={theme ? "card" : "Light"}>
            <button onClick={()=>setTheme(!theme)}>{theme ? "Dark" : "Light"}</button>
            <div className={theme ? "card" : "Light"}>
                 <h3>Q4. Dynamic Theme Switcher
Implement a light/dark mode toggle using state and apply different CSS styles dynamically.</h3>
        <div className={theme ? "card" : " Light Light-hover"} >
            <h2>Card 1</h2>
            <h3>Info 1</h3>
            <h5>Warje</h5>
            <p>Hello From Warje</p>
        </div>
            </div>
        </div>
    </div>
  )
}
