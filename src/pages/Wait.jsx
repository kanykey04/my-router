import React, {useState} from 'react'


function wait() {
   const [colorOne,setColorOne] = useState("");
   const[colorTwo,setColorTwo] = useState("");
   const [colorThree,setColorThree] = useState("");
   const [inputValue,setInputValue] = useState("");


   const handleChangeColor = () => {
    const value = inputValue.trim().toLowerCase();


    setColorOne("");
    setColorTwo("");
    setColorThree("");

    if(value === "red") {
        setColorOne("red");
    }else if (value === "pink") {
        setColorTwo("pink");
    }else if (value === "green"){
        setColorThree("green");
    }

    setInputValue("");
    
   };
  return (
    <div>
      Wait
      <div style={{padding:"20px"}}></div>

      <input type="text" 
      value={inputValue}
      placeholder="түсүн жаз"
      onChange={function(event){setInputValue(event.target.value);}}/>


    <button onClick = {handleChangeColor}>Ok</button>
    <div style = {{display: "flex", flexWrap:"wrap" , }}>

    <div style = {{width:"170px", height:"150px", marginTop:"20px", backgroundColor: colorOne}}></div>
    <div style = {{width:"170px", height:"150px", marginTop:"10px", backgroundColor: colorTwo}}></div>
    <div style = {{width:"170px", height:"150px", marginTop:"30px", backgroundColor: colorThree}}></div>
    </div>
    </div>
  );
}

export default wait