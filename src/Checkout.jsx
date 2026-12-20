
import { useState } from 'react'
import './Extra.css'

function Checkout({ bag, total, onBack, onSuccess }) {
  const [method, setMethod] = useState('UPI')
  const [upi, setUpi] = useState('')
  const [card, setCard] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [name, setName] = useState('')
  const [bank, setBank] = useState('')
  const [processing, setProcessing] = useState(false)
  const [address, setAddress] = useState('Shaikh Imran, Bengaluru, Karnataka - 560001')

  const validUPI = /^[\w.-]+@[\w.-]+$/.test(upi)

  const validExpiry = (() => {
    if (!/^\d{2}\/\d{2}$/.test(expiry)) return false
    const [month, year] = expiry.split('/').map(Number)
    if (month < 1 || month > 12) return false
    const current = new Date()
    const expiryYear = 2000 + year
    return expiryYear > current.getFullYear() ||
      (expiryYear === current.getFullYear() && month >= current.getMonth() + 1)
  })()

  const validCard =
    /^\d{16}$/.test(card) &&
    validExpiry &&
    /^\d{3,4}$/.test(cvv) &&
    name.trim().length > 1

  const valid =
    method === 'UPI' ? validUPI :
    method === 'Card' ? validCard :
    method === 'Net Banking' ? !!bank :
    method === 'COD' ? total < 5000 : false

  function pay() {
    if (!valid || processing || bag.length === 0) return

    setProcessing(true)
    setTimeout(() => onSuccess(method), 1200)
  }

  const subtotal = bag.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const mrp = bag.reduce((sum, item) => sum + item.mrp * item.quantity, 0)
  const delivery = subtotal >= 999 ? 0 : 49
  const discount = Math.max(0, subtotal + delivery - total)

  return (
    <div className="extra-page">
      <button className="back-button" onClick={onBack}>← Back to Bag</button>

      <h1>Checkout</h1>

      <div className="checkout-layout">
        <section className="checkout-panel">
          <h2>Delivery Address</h2>
          <p>{address}</p>
          <button className="text-action" onClick={() => {
            const a = prompt('Enter delivery address')
            if (a?.trim()) setAddress(a)
          }}>
            Change address
          </button>

          <h2>Payment Method</h2>

          {['UPI', 'Card', 'Net Banking', 'COD'].map(m => (
            <button
              key={m}
              className={`method-button ${method === m ? 'selected' : ''}`}
              onClick={() => setMethod(m)}
            >
              {m}
            </button>
          ))}

          {method === 'UPI' && (
            <div className="payment-fields">
              <p>Pay using GPay, PhonePe, Paytm or another UPI app.</p>
              <input
                placeholder="Enter UPI ID (example@upi)"
                value={upi}
                onChange={e => setUpi(e.target.value)}
              />
              {upi && !validUPI && <small className="error-message">Enter a valid UPI ID.</small>}
            </div>
          )}

          {method === 'Card' && (
            <div className="payment-fields">
              <input
                placeholder="Card number (16 digits)"
                maxLength="16"
                value={card}
                onChange={e => setCard(e.target.value.replace(/\D/g, '').slice(0, 16))}
              />
              <input
                placeholder="Cardholder name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
              <div className="field-row">
                <input
                  placeholder="MM/YY"
                  maxLength="5"
                  value={expiry}
                  onChange={e => {
                    let v = e.target.value.replace(/\D/g, '').slice(0, 4)
                    if (v.length > 2) v = v.slice(0, 2) + '/' + v.slice(2)
                    setExpiry(v)
                  }}
                />
                <input
                  placeholder="CVV"
                  type="password"
                  maxLength="4"
                  value={cvv}
                  onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                />
              </div>
              <small>Demo only. Do not enter real card details.</small>
            </div>
          )}

          {method === 'Net Banking' && (
            <div className="payment-fields">
              <select value={bank} onChange={e => setBank(e.target.value)}>
                <option value="">Select your bank</option>
                {['SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank'].map(b => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>
          )}

          {method === 'COD' && (
            <p className="error-message">
              {total >= 5000
                ? 'Cash on Delivery is available only below ₹5,000.'
                : 'Cash on Delivery is available for this order.'}
            </p>
          )}

          <button
            className="checkout-button"
            disabled={!valid || processing || bag.length === 0}
            onClick={pay}
          >
            {processing ? 'Processing...' : `Pay ₹${total.toLocaleString('en-IN')}`}
          </button>

          <small>Demo checkout. No real payment will be processed.</small>
        </section>

        <aside className="price-summary">
          <h2>Order Summary</h2>

          {bag.map(i => (
            <p key={`${i.id}-${i.size}`}>
              {i.name} × {i.quantity}
              <span>₹{(i.price * i.quantity).toLocaleString('en-IN')}</span>
            </p>
          ))}

          <hr />

          <div className="summary-row">
            <span>Total MRP</span>
            <span>₹{mrp.toLocaleString('en-IN')}</span>
          </div>

          <div className="summary-row">
            <span>Product Discount</span>
            <span>-₹{(mrp - subtotal).toLocaleString('en-IN')}</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span>{delivery === 0 ? 'FREE' : `₹${delivery}`}</span>
          </div>

          {discount > 0 && (
            <div className="summary-row discount-row">
              <span>Coupon Discount</span>
              <span>-₹{discount.toLocaleString('en-IN')}</span>
            </div>
          )}

          <hr />

          <h3>
            Payable Amount
            <span>₹{total.toLocaleString('en-IN')}</span>
          </h3>
        </aside>
      </div>

      <footer>Made with ❤️ by Shaikh Imran</footer>
    </div>
  )
}

export default Checkout
