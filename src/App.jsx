import React, { useState } from 'react'

function App() {
    const colors  = JSON.parse(localStorage.getItem('color'))
    const [r,setR]=useState(colors && colors.r?colors.r:0);
     const [g,setG]=useState(colors && colors.g?colors.g:0);
      const [b,setB]=useState(colors && colors.b?colors.b:0);

      const save = () => {
        localStorage.setItem("color",JSON.stringify({r,g,b}))
      }
  return (
    <div>
        <h1>Color Mixer</h1>
        <div style={{backgroundColor:"rgb("+r+","+g+","+b+")",width:"200px",height:"200px"}}>

        </div>
        <label htmlFor="">Red</label>
        <input type="range" min={0} max={255}
        onChange={(event)=>setR(event.target.value)
        }/><br /><br />
        <label htmlFor="">Red</label>
        <input type="range"  min={0} max={255} 
        onChange={(event)=>setG(event.target.value)}/><br /><br />
        <label htmlFor="">Red</label>
        <input type="range"  min={0} max={255}
        onChange={(event)=>setB(event.target.value)}/><br /><br />
        <button onClick={save}>Save Color</button>
    </div>
  )
}

export default App