import React,{useState} from "react";
function App()
{
  const[temp,settemp]=useState(0);
  const handleincrease=()=>settemp(temp+1);
  const handledecrease=()=>settemp(temp-1);
  const handlechange=(e)=>settemp(Number(e.target.value));

  return(
    <div className="app">
      <div className="converter">
      <h1>Temparature Converter</h1>
      <Tempdisplay temp={temp}/>

      <Tempcontrols 
        Increase={handleincrease}
        Decrease={handledecrease}
      />

      <Tempinput
        temp={temp}
        onchange={handlechange}
      />
      </div>
    </div>
  );
}
function Tempdisplay({temp})
{
  const fahrenheit=(temp*9)/5+32;
  return(
    <div>
      <h2>Celsius:{temp}C</h2>
      <h2>Fahrenheit:{fahrenheit.toFixed(1)}F</h2>
    </div>
  );
}
function Tempcontrols({Increase,Decrease})
{
  return(
    <div>
      <button onClick={ Decrease}>Decrease</button>
      <button onClick={Increase}>Increase</button>
    </div>
  );
}
function Tempinput({temp,onchange})
{
  return(
    <div>
      <label>Enter Celsius:</label>
      <input type="number" value={temp} onchange={onchange}/>
    </div>
  );
}

export default App;