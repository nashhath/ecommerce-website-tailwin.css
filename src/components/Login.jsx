import { useState } from 'react'

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ name: '', email: '', address: '', phone: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.name && form.email && form.address && form.phone) {
      onLogin(form)
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome to Electric Store</h2>
        <p>Please enter your details to continue</p>
        <form onSubmit={handleSubmit}>
          <input 
            placeholder="Full Name" 
            value={form.name} 
            onChange={e => setForm({...form, name: e.target.value})} 
            required 
          />
          <input 
            placeholder="Email Address" 
            type="email" 
            value={form.email} 
            onChange={e => setForm({...form, email: e.target.value})} 
            required 
          />
          <input 
            placeholder="Phone Number" 
            type="tel" 
            value={form.phone} 
            onChange={e => setForm({...form, phone: e.target.value})} 
            required 
          />
          <textarea 
            placeholder="Address" 
            value={form.address} 
            onChange={e => setForm({...form, address: e.target.value})} 
            required 
          />
          <button type="submit" className="btn-primary">Enter Store</button>
        </form>
      </div>
    </div>
  )
}