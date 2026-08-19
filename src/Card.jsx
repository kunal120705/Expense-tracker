import React from 'react'
import "./Card.css"

const Card = ({ expense,index,deletecard }) => {
  return (
    <div className="expensecard">
      <div className="carddata">
        <h1>₹{expense.amount}</h1>
        <h2>{expense.title}</h2>
        <h2>{expense.category}</h2>
        <p>{expense.date}</p>
      <button className="delete btn-style" onClick={()=>deletecard(index)}>Delete</button>
      </div>
    </div>
  );
};
export default Card
