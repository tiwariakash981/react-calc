import React from 'react'
import { useState } from 'react'
import { evaluate } from 'mathjs'

function Calculator() {
  let [input,setInput] = useState('')

  const handleClick =  (para) => {
    if(para === '-' || para === '+' || para === '*' || para === '/' ){
      if (input.slice(-1) === '-' || input.slice(-1) === '+' || input.slice(-1) === '*' || input.slice(-1) === '/'  ){
        setInput(input.slice(0,-1) + para );
        return;
      }
    }
    setInput((prev)=> prev + para ) 
  }
  const evaluatee = () => {
    try{
    setInput(evaluate(input).toString());}
    catch(error){
      alert('error: enter proper values' + error.message)
    }
    console.log(input)
    // return input();
  }
  const handleClear = ()=>{
    setInput('');
  }

  return (
    <div>
      <input value={input} /> <p>input: {input}</p>
      <button onClick={()=>handleClick(1)} >1</button>
      <button onClick={()=>handleClick(2)} >2</button>
      <button onClick={()=>handleClick(3)} >3</button>
      <button onClick={()=>handleClick(4)} >4</button>
      <button onClick={()=>handleClick(5)} >5</button>
      <button onClick={()=>handleClick(6)} >6</button>
      <button onClick={()=>handleClick(7)} >7</button>
      <button onClick={()=>handleClick(8)} >8</button>
      <button onClick={()=>handleClick(9)} >9</button>
      <button onClick={()=>handleClick("-")} >-</button>
      <button onClick={()=>handleClick("+")} >+</button>
      <button onClick={()=>handleClick("/")} >/</button>
      <button onClick={()=>handleClick('*')} >*</button>
      <button onClick={evaluatee} >=</button>
      <button onClick={handleClear} >C</button>
    </div>
  )
}

export default Calculator