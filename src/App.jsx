import { useState } from 'react'
import './index.css'

function App(){
  const [display , setDisplay]= useState('0');
  const [operator , setOperator]= useState(null);
  const [operand , setOperand]= useState(null);
  const [newNumber , setNewNumber]= useState(false);

  function pressButton(value){
    if(newNumber){
      setDisplay(value);
      setNewNumber(false)
    }else{
      if (display === '0'){
        setDisplay(value);
      }else {
        setDisplay(display + value);
      }
    }
  };

  function pressOperator(operation){
    setOperand(parseFloat(display));
    setOperator(operation);
    setNewNumber(true);
  };

  function calculate(){
    const num = parseFloat(display);

    if (operator && operand !== null){
      let result;
      switch (operator){
        case '+':
          result = operand + num;
          break;
        case '-':
          result = operand - num;
          break;
        case '*':
          result = operand * num;
          break;
        case '/':
          result = operand / num;
          break;
        default:
          return;
      }
      setDisplay(result.toString());
      setOperator(null);
      setOperand(null);
    }
  };

  function clear(){
    setDisplay('0');
    setOperand(null);
    setOperator(null);
  }

  return(
    <div className='box-content h-80 w-80 border-4 border-zinc-500 shadow-2xl rounded-tl-lg bg-pink-100 shadow-gray-500'>
      <div>
        <input readOnly value={display} className='border-solid border-2 border-zink-300 bg-white w-80 h-10' />
      </div>
      <div className="grid grid-cols-3 gap-1 mt-4">
        {[1,2,3,4,5,6,7,8,9,0].map(num => (
          <button key={num} onClick={() => pressButton(num.toString())} className="border-solid border-2 border-zink-300 bg-gray-100">{num}</button>
        ))}
        <button onClick={() => pressOperator('+')} className='border-solid border-2 border-zink-300 bg-gray-100'>+</button>
        <button onClick={() => pressOperator('-')} className='border-solid border-2 border-zink-300 bg-gray-100'>-</button>
        <button onClick={() => pressOperator('*')} className='border-solid border-2 border-zink-300 bg-gray-100'>*</button>
        <button onClick={() => pressOperator('/')} className='border-solid border-2 border-zink-300 bg-gray-100'>/</button>
        <button onClick={calculate} className='border-solid border-2 border-zink-300 bg-gray-100'>=</button>
        <button onClick={clear} className='border-solid border-2 border-zink-300 bg-gray-100'>C</button>
      </div>
    </div>
  )
}

export default App;