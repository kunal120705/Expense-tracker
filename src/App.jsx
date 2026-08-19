import { useState, useEffect } from 'react'
import './App.css'
import Card from './Card';
import ExpenseForm from './Form';
import Addamount from './Addamount';

function App() {
  const [showtotalamount,setshowtotalamount]=useState(false);
  const [totalamount,settotalamount] = useState(()=>{
    const savedAmount = localStorage.getItem("totalamount");
    return savedAmount ? JSON.parse(savedAmount):[];
  })
  useEffect(() => {
    localStorage.setItem("totalamount", JSON.stringify(totalamount));
  }, [totalamount]);
  
  const addamount1=(amount)=>{
    settotalamount(Number(totalamount)+Number(amount));
  }
  const [expenses, setexpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);
  const [form, setform] = useState(false);
  const addExpense = (expense) => {
    setexpenses([...expenses, expense])
  }
 
  const deletecard = (index)=>{
    const newexpense = expenses.filter((_,i)=>i!==index);
    setexpenses(newexpense);
  }
  let spent = expenses.reduce((total, expense) => {
    return total + Number(expense.amount);
  }, 0);
  let balance = totalamount - spent;
   if(balance<0){
    alert("Please Check Total Amount")
  }
  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const year = today.getFullYear();
  const date = `${day}/${month}/${year}`;

  return (
    <>

      <div className="main">
        <div className="maincard">
          <div className="upper">
            <div className="nav">
              <div className="navright">
                <h1>{`Balance : ${balance}`}</h1>
                <h2>{`Spent : ${spent}`}</h2>
                <h2>{`Total Amount : ${totalamount}`}</h2>
                <h2>{`Date : ${date}`}</h2>
              </div>
              <div className="searchbar">
                <input type="text" placeholder='Search Expense' />
                <button className="btn-style">Search</button>
              </div>
              <div className="button">
                <button className="addexpense btn-style" onClick={() => setform(true)}>Add Expense</button>
                {form && (
                  <div className="form-overlay">
                    <div className="form-popup">
                      <div className='closebtn'>
                        <button className="close btn-style" onClick={() => setform(false)}>x</button></div>
                      <ExpenseForm addExpense={addExpense} closeForm={() => setform(false)} />
                    </div>
                  </div>
                )}
                <button className="addamount btn-style" onClick={()=>setshowtotalamount(true)}>Add Amount</button>
                {showtotalamount && <div className="form-overlay">
                    <div className="form-popup">
                      <div className='closebtn'>
                        <button className="close btn-style" onClick={() => setshowtotalamount(false)}>x</button></div>
                      <Addamount  addamount1={addamount1} closeform={() => setshowtotalamount(false)} />
                    </div>
                  </div> }
                  <button className="clearamount btn-style pad" onClick={()=>settotalamount(0)}>Clear Amount</button>

              </div>

            </div>
          </div>
          <div className="lower">
            {expenses.map((expense, index) => (
              <Card expense={expense} index={index} deletecard={deletecard} />
            ))}
          </div>

        </div>
      </div>
    </>
  )
}

export default App
