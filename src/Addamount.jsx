import React ,{useState} from 'react'
import "./form.css"

const Addamount = ({addamount1,closeform}) => {
    const [totalamount1,settotalamount1] = useState()
    const handleamount=(e)=>{
        e.preventDefault();

        addamount1(totalamount1);
        closeform();
    }
  return (
    <div>
      <form onSubmit={handleamount} >
        <label>
            <div className='pad'>
                Enter Amount
            </div>
            <input type="number" value={totalamount1} onChange={(e) => settotalamount1(e.target.value) }/>
            <div className='addamountbtn'>
            <button className="submit btn-style" type='submit'>Submit</button>
            </div>
        </label>
      </form>
    </div>
  )
}

export default Addamount
