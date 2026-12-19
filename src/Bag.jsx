
import './Bag.css'

function Bag({ bag, setBag, onBack, onCheckout }) {
  const updateQuantity = (id, size, change) => {
    const updated = bag
      .map(item =>
        item.id === id && item.size === size
          ? { ...item, quantity: item.quantity + change }
          : item
      )
      .filter(item => item.quantity > 0)

    setBag(updated)
    localStorage.setItem('quickeeeBag', JSON.stringify(updated))
  }

  const removeItem = (id, size) => {
    const updated = bag.filter(
      item => !(item.id === id && item.size === size)
    )
    setBag(updated)
    localStorage.setItem('quickeeeBag', JSON.stringify(updated))
  }

  const total = bag.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  )

  const mrpTotal = bag.reduce(
    (sum, item) => sum + item.mrp * item.quantity, 0
  )

  const delivery = total >= 999 ? 0 : 49
  const itemCount = bag.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="bag-page">
      <div className="bag-container">

        <button className="back-button" onClick={onBack}>
          ← Continue Shopping
        </button>

        <div className="bag-heading">
          <div>
            <h1>Shopping Bag</h1>
            <p>{itemCount} items in your bag</p>
          </div>
          <span className="bag-count">{itemCount} ITEMS</span>
        </div>

        {bag.length === 0 ? (
          <div className="empty-bag">
            <div className="empty-icon">🛍️</div>
            <h2>Your bag is empty</h2>
            <p>Looks like you haven't added anything to your bag yet.</p>
            <button className="checkout-button" onClick={onBack}>
              Explore Collection
            </button>
          </div>
        ) : (
          <div className="bag-layout">

            <section className="bag-items-section">
              <div className="section-heading">
                <h2>Your Products</h2>
                <span>{bag.length} different products</span>
              </div>

              <div className="bag-items">
                {bag.map(item => (
                  <article
                    className="bag-item"
                    key={`${item.id}-${item.size}`}
                  >
                    <div className="bag-shoe">
                      <span>👟</span>
                    </div>

                    <div className="bag-details">
                      <div className="bag-product-top">
                        <div>
                          <p className="bag-brand">{item.brand}</p>
                          <h3>{item.name}</h3>
                        </div>

                        <button
                          className="remove-button"
                          onClick={() => removeItem(item.id, item.size)}
                        >
                          Remove
                        </button>
                      </div>

                      <div className="bag-product-info">
                        <span>Size: <strong>{item.size}</strong></span>
                        <span className="bag-stock">In Stock</span>
                      </div>

                      <div className="bag-product-bottom">
                        <div className="bag-price">
                          <strong>₹{item.price.toLocaleString('en-IN')}</strong>
                          {item.mrp > item.price && (
                            <del>₹{item.mrp.toLocaleString('en-IN')}</del>
                          )}
                        </div>

                        <div className="quantity-area">
                          <span>Quantity</span>
                          <div className="quantity-controls">
                            <button
                              onClick={() => updateQuantity(item.id, item.size, -1)}
                              aria-label="Decrease quantity"
                            >
                              −
                            </button>
                            <strong>{item.quantity}</strong>
                            <button
                              onClick={() => updateQuantity(item.id, item.size, 1)}
                              aria-label="Increase quantity"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <aside className="price-summary">
              <h2>Price Details</h2>

              <div className="summary-row">
                <span>Total MRP</span>
                <span>₹{mrpTotal.toLocaleString('en-IN')}</span>
              </div>

              <div className="summary-row discount-row">
                <span>Discount on MRP</span>
                <span>-₹{(mrpTotal - total).toLocaleString('en-IN')}</span>
              </div>

              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>{delivery === 0 ? 'FREE' : '₹49'}</span>
              </div>

              {total < 999 && (
                <div className="free-delivery-note">
                  Add ₹{(999 - total).toLocaleString('en-IN')} more for free delivery.
                </div>
              )}

              <div className="summary-divider" />

              <div className="summary-total">
                <span>Total Amount</span>
                <strong>₹{(total + delivery).toLocaleString('en-IN')}</strong>
              </div>

              <button className="checkout-button" onClick={onCheckout}>
                Continue to Checkout →
              </button>

              <div className="secure-checkout">
                <span>🔒</span>
                <p>Safe and secure checkout</p>
              </div>
            </aside>

          </div>
        )}
      </div>

      <footer>MADE BY ME SHAIKH IMRAN</footer>
    </div>
  )
}

export default Bag
