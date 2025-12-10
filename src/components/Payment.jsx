import { useState } from 'react'

export default function Payment({ total, close, onSuccess }) {
  const [method, setMethod] = useState('card')
  const [form, setForm] = useState({ name: '', email: '', card: '', cvv: '', expiry: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSuccess()
  }

  return (
    <div className="modal" onClick={close}>
      <div className="modal-box payment-modal" onClick={e => e.stopPropagation()}>
        <button className="close" onClick={close}>✕</button>
        <h2>Payment</h2>
        <div className="payment-total">Total: ₹{total}</div>
        
        <div className="payment-methods">
          <button className={method === 'card' ? 'active' : ''} onClick={() => setMethod('card')}>Credit Card</button>
          <button className={method === 'upi' ? 'active' : ''} onClick={() => setMethod('upi')}>UPI</button>
          <button className={method === 'cod' ? 'active' : ''} onClick={() => setMethod('cod')}>Cash on Delivery</button>
        </div>

        <form onSubmit={handleSubmit}>
          <input placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          
          {method === 'card' && (
            <>
              <input placeholder="Card Number" value={form.card} onChange={e => setForm({...form, card: e.target.value})} required />
              <div className="card-row">
                <input placeholder="MM/YY" value={form.expiry} onChange={e => setForm({...form, expiry: e.target.value})} required />
                <input placeholder="CVV" value={form.cvv} onChange={e => setForm({...form, cvv: e.target.value})} required />
              </div>
            </>
          )}
          
          {method === 'upi' && (
            <input placeholder="UPI ID" required />
          )}
          
          <button type="submit" className="btn-primary">Pay ₹{total}</button>
        </form>
      </div>
    </div>
  )
}