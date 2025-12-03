//import logo from './logo.svg';
//import './App.css';

function App() {
  return (
    <TipCalculator />
  );
}

function TipCalculator () {
  return(
    <div>
      <BillAmount />
      <Percentage>How did you enjoy your visit today?</Percentage>
      <Percentage>How did your friend enjoy the visit today?</Percentage>
      <TotalAmount />
      <Reset />
    </div>
  )
}

function BillAmount(){
  return (
    <div>
      <label>How much was the bill?</label>
      <input type="text" placeholder="Bill value"/>
    </div>
  )
}

function Percentage({ children }) {
  return(
    <div>
      <label>{children}</label>
      <select>
        <option value={0}>Dissatisfied (0%)</option>
        <option value={10}>It was okay (10%)</option>
        <option value={15}>It was good (15%)</option>
        <option value={20}>Simply amazing (20%)</option>
      </select>
    </div>
  )
}

function TotalAmount() {
  return(
    <h3>You pay $ (This is the amount you both pay)</h3>
  )
}

function Reset() {
  return(
    <button>Reset</button>
  )
}

export default App;
