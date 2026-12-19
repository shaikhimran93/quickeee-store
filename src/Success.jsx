
import './Extra.css'

function Success({order,bag,onContinue}) {
  return <div className="success-page">
    <div className="success-icon">✓</div>
    <h1>Order Confirmed!</h1>
    <p>Thank you for shopping with Solecraft.</p>
    {order&&<div className="success-card">
      <h3>Order Details</h3>
      <p>Order ID <strong>{order.id}</strong></p>
      <p>Amount Paid <strong>₹{order.amount.toLocaleString('en-IN')}</strong></p>
      <p>Payment Method <strong>{order.method}</strong></p>
      <p>Order Date <strong>{order.date}</strong></p>
      <p>Estimated delivery <strong>5–7 business days</strong></p>
      <hr/>
      <h3>Items</h3>
      {bag.map(i=><p key={`${i.id}-${i.size}`}>{i.name} · {i.size} × {i.quantity}</p>)}
    </div>}
    <button className="checkout-button" onClick={onContinue}>Continue Shopping</button>
    <footer>Made with ❤️ by Shaikh Imran</footer>
  </div>
}
export default Success
