
import {useState} from 'react'
import './Extra.css'

function Checkout({bag,total,onBack,onSuccess}) {
  const [method,setMethod]=useState('UPI')
  const [upi,setUpi]=useState('')
  const [card,setCard]=useState('')
  const [expiry,setExpiry]=useState('')
  const [cvv,setCvv]=useState('')
  const [name,setName]=useState('')
  const [bank,setBank]=useState('')
  const [processing,setProcessing]=useState(false)
  const [address,setAddress]=useState('Shaikh Imran, Bengaluru, Karnataka - 560001')

  const validUPI=/^[\w.-]+@[\w.-]+$/.test(upi)
  const validCard=/^\d{16}$/.test(card.replace(/\s/g,''))&&/^\d{2}\/\d{2}$/.test(expiry)&&/^\d{3,4}$/.test(cvv)&&name.trim().length>1
  const valid=method==='UPI'?validUPI:method==='Card'?validCard:method==='Net Banking'?!!bank:true

  function pay() {
    if(!valid||processing)return
    setProcessing(true)
    setTimeout(()=>onSuccess(method),1200)
  }

  return <div className="extra-page">
    <button className="back-button" onClick={onBack}>← Back to Bag</button>
    <h1>Checkout</h1>
    <div className="checkout-layout">
      <section className="checkout-panel">
        <h2>Delivery Address</h2>
        <p>{address}</p>
        <button className="text-action" onClick={()=>{const a=prompt('Enter delivery address');if(a?.trim())setAddress(a)}}>Change address</button>

        <h2>Payment Method</h2>
        {['UPI','Card','Net Banking','COD'].map(m=><button key={m} className={`method-button ${method===m?'selected':''}`} onClick={()=>setMethod(m)}>{m}</button>)}

        {method==='UPI'&&<div className="payment-fields">
          <p>Pay using GPay, PhonePe, Paytm or another UPI app.</p>
          <input placeholder="Enter UPI ID (example@upi)" value={upi} onChange={e=>setUpi(e.target.value)}/>
          {upi&&!validUPI&&<small className="error-message">Enter a valid UPI ID.</small>}
        </div>}

        {method==='Card'&&<div className="payment-fields">
          <input placeholder="Card number (16 digits)" maxLength="19" value={card} onChange={e=>setCard(e.target.value.replace(/\D/g,'').slice(0,16))}/>
          <input placeholder="Cardholder name" value={name} onChange={e=>setName(e.target.value)}/>
          <div className="field-row">
            <input placeholder="MM/YY" maxLength="5" value={expiry} onChange={e=>setExpiry(e.target.value)}/>
            <input placeholder="CVV" type="password" maxLength="4" value={cvv} onChange={e=>setCvv(e.target.value.replace(/\D/g,''))}/>
          </div>
          <small>Demo only. Do not enter real card details.</small>
        </div>}

        {method==='Net Banking'&&<div className="payment-fields">
          <select value={bank} onChange={e=>setBank(e.target.value)}>
            <option value="">Select your bank</option>
            {['SBI','HDFC Bank','ICICI Bank','Axis Bank','Kotak Mahindra Bank'].map(b=><option key={b}>{b}</option>)}
          </select>
        </div>}

        {method==='COD'&&total>=5000&&<p className="error-message">Cash on Delivery is available only below ₹5,000.</p>}
        <button className="checkout-button" disabled={!valid||(method==='COD'&&total>=5000)||processing} onClick={pay}>
          {processing?'Processing...':`Pay ₹${total.toLocaleString('en-IN')}`}
        </button>
        <small>Demo checkout. No real payment will be processed.</small>
      </section>

      <aside className="price-summary">
        <h2>Order Summary</h2>
        {bag.map(i=><p key={`${i.id}-${i.size}`}>{i.name} × {i.quantity}<span>₹{(i.price*i.quantity).toLocaleString('en-IN')}</span></p>)}
        <hr/>
        <h3>Payable Amount <span>₹{total.toLocaleString('en-IN')}</span></h3>
      </aside>
    </div>
    <footer>Made with ❤️ by Shaikh Imran</footer>
  </div>
}

export default Checkout
