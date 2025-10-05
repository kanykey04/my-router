import React, {useState} from 'react'

function Active() {
    const[text,setText] = useState("aimir")
    const [ number,setNumber ] = useState(25)
    const [color,setColor] =useState("red")
    const [box,setBox] = useState(false)
    
  return (
    <div>
      Active 
      <h2>{text}</h2>
      <button on onClick={() => setText("bektur") }>pick me</button>
      <h4>{number}</h4>
    <button on onClick={() => setNumber(number +10)}>add</button>
    <div style={{width: "200px", height: "150px", backgroundColor: color  }}></div>
    <button onClick={() => setColor("black")}>Change color </button>
    { box && <div className='box'></div>}
   <button onClick={() => setBox(!box)}>{box ? "open" : "close"} </button>
    </div>
  )
}

export default Active
