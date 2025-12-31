//import logo from './logo.svg';
//import './App.css';

import { useState } from "react";

function App() {
  return (
    <TipCalculator />
  );
}

function TipCalculator () {
  const [bill, setBill] = useState("");
  const [percent1, setPercent1] = useState(0);
  const [percent2, setPercent2] = useState(0);

  const tip = bill * ((percent1 + percent2)/2/100)

  function handleReset(){
    setBill('');
    setPercent1(0);
    setPercent2(0);
  }

  return(
    <div>
      <BillAmount bill={bill} setBill={setBill} />
      <Percentage percent={percent1} onSelect={setPercent1} >
        How did you enjoy your visit today?
      </Percentage>
      <Percentage percent={percent2} onSelect={setPercent2}>
        How did your friend enjoy the visit today?
      </Percentage>
      
      {bill > 0 &&(
        <>
          <TotalAmount bill={bill} tip={tip}/>
          <Reset onReset={handleReset} />
        </>
      )}
    </div>
  )
}

function BillAmount({ bill, setBill}){
  return (
    <div>
      <label>How much was the bill?</label>
      <input 
        type="text" 
        placeholder="Bill value" 
        value={bill} 
        onChange={e => setBill(Number(e.target.value))} />
    </div>
  )
}

function Percentage({ children, percent, onSelect }) {
  return(
    <div>
      <label>{children}</label>
      <select value={percent} onChange={e => onSelect(Number(e.target.value))}>
        <option value={0}>Dissatisfied (0%)</option>
        <option value={10}>It was okay (10%)</option>
        <option value={15}>It was good (15%)</option>
        <option value={20}>Simply amazing (20%)</option>
      </select>
    </div>
  )
}

function TotalAmount({bill, tip}) {
  return(
    <h3>You pay ${bill + tip} (This is the amount you both pay)</h3>
  )
}

function Reset({onReset}) {
  return(
    <button onClick={onReset}>Reset</button>
  )
}

export default App;
