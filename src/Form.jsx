import React,{useState} from 'react'
import "./form.css"

const ExpenseForm = ({ addExpense , closeForm}) => {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const expense = {
            id: Date.now(),
            title: title,
            amount: amount,
            category: category,
            date: date
        };
        console.log(expense)
        addExpense(expense);
        closeForm();
    };
    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>
                    <div className="pad">
                        Expense Name
                    </div>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}required />
                </label>
            </div>
            <div>
                <label>
                    <div className="pad">
                        Amount
                    </div>
                    <input type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} required />
                </label>
            </div>
            <div>
                <label>
                    <div className="pad">
                        Category</div>
                    <select value={category} onChange={(e)=>setCategory(e.target.value)} required>
                        <option value="">Select Category</option>
                        <option value="food">Food</option>
                        <option value="travel">Travel</option>
                        <option value="shopping">Shopping</option>
                        <option value="other">Other</option>
                    </select>
                </label>
            </div>
            <label>
                <div className="pad">Date</div>

                <input type="date" value={date} onChange={(e)=>setDate(e.target.value)}/>
            </label>
            <div ><button type="submit" className='formbtn'>Add Expense</button></div>
        </form>
    )
};

export default ExpenseForm;
