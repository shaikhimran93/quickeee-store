
import './Extra.css'

const coupons = [
  {code:'WELCOME10',title:'Welcome Offer',desc:'Get 10% off your order',min:500,type:'percent',value:10},
  {code:'SAVE200',title:'Flat ₹200 OFF',desc:'Save ₹200 on shopping',min:1500,type:'flat',value:200},
  {code:'SNEAKER15',title:'Sneaker Special',desc:'15% off up to ₹300',min:1000,type:'percent',value:15,cap:300},
  {code:'FREESHIP',title:'Free Delivery',desc:'Free delivery on orders above ₹499',min:499,type:'flat',value:49},
  {code:'BIG500',title:'Big Savings',desc:'Flat ₹500 off',min:3000,type:'flat',value:500}
]

function Coupons({bag,coupon,setCoupon,onBack}) {
  const [code,setCode] = React.useState('')
  const [message,setMessage] = React.useState('')
  const subtotal=bag.reduce((s,i)=>s+i.price*i.quantity,0)

  function apply(c) {
    if(subtotal<c.min){setMessage(`Minimum order ₹${c.min} required.`);return}
    setCoupon(c)
    onBack()
  }

  function manualApply() {
    const found=coupons.find(c=>c.code.toLowerCase()===code.trim().toLowerCase())
    if(!found){setMessage('Invalid coupon code. Please try again.');return}
    apply(found)
  }

  return <div className="extra-page">
    <button className="back-button" onClick={onBack}>← Back to Bag</button>
    <h1>Offers & Coupons</h1>
    <p>Choose an offer for your shopping bag.</p>
    <div className="manual-code">
      <input placeholder="Enter coupon code" value={code} onChange={e=>setCode(e.target.value)}/>
      <button onClick={manualApply}>Apply</button>
    </div>
    {message&&<p className="error-message">{message}</p>}
    {coupons.map(c=>{
      const eligible=subtotal>=c.min
      return <div className="coupon-card" key={c.code}>
        <div><h3>{c.title}</h3><strong>{c.code}</strong><p>{c.desc}</p><small>Minimum order: ₹{c.min}</small>
        {!eligible&&<p className="error-message">Add ₹{(c.min-subtotal).toLocaleString('en-IN')} more to use this coupon.</p>}</div>
        <button disabled={!eligible} onClick={()=>apply(c)}>{coupon?.code===c.code?'Applied':'Apply'}</button>
      </div>
    })}
    <footer>Made with ❤️ by Shaikh Imran</footer>
  </div>
}

import React from 'react'
export default Coupons

