export default function Cart({ cart, updateCart, close, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const removeItem = (id) => {
    updateCart(id, 0)
  }

  return (
    <div className="modal" onClick={close}>
      <div className="modal-box cart-modal" onClick={e => e.stopPropagation()}>
        <button className="close" onClick={close}>✕</button>
        <h2>Shopping Cart ({cart.length} items)</h2>
        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>🛒 Your cart is empty</p>
            <p>Add some products to get started!</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="item-details">
                    <h4>{item.name}</h4>
                    <p className="item-brand">{item.brand}</p>
                    <p className="item-price">₹{item.price} each</p>
                  </div>
                  <div className="item-controls">
                    <div className="quantity">
                      <button onClick={() => updateCart(item.id, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateCart(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeItem(item.id)}>
                      🗑️ Remove
                    </button>
                  </div>
                  <div className="item-total">
                    ₹{item.price * item.quantity}
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>₹{total}</span>
              </div>
              <div className="summary-row">
                <span>Shipping:</span>
                <span>{total > 999 ? 'Free' : '₹50'}</span>
              </div>
              <div className="summary-row total-row">
                <span>Total:</span>
                <span>₹{total > 999 ? total : total + 50}</span>
              </div>
              <button className="btn-primary" onClick={() => {close(); onCheckout()}}>Proceed to Payment</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}