import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/axios'

const qualificationOptions = ['High School', 'Bachelors', 'Masters', 'PhD']
const stateOptions = ['Tamil Nadu', 'Karnataka', 'Andra']

const RegisterForm = () => {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    dob: '',
    qualification: [],
    gender: '',
    state: '',
    address: '',
    email: '',
    phoneNumber: '',
    password: '',
    rePassword: ''
  })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    if (type === 'checkbox' && name === 'qualification') {
      setForm((prev) => {
        const set = new Set(prev.qualification)
        if (checked) set.add(value)
        else set.delete(value)
        return { ...prev, qualification: Array.from(set) }
      })
    } else {
      setForm((prev) => ({ ...prev, [name]: value }))
    }
  }

  const validate = () => {
    const { name, dob, qualification, gender, state, address, email, phoneNumber, password, rePassword } = form

    if (!name || !dob || qualification.length === 0 || !gender || !state || !address || !email || !phoneNumber || !password || !rePassword) {
      setError('All fields are required')
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError('Invalid email')
      return false
    }

    if (!/^\d{10}$/.test(phoneNumber)) {
      setError('Phone must be 10 digits')
      return false
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return false
    }

    if (password !== rePassword) {
      setError('Passwords do not match')
      return false
    }

    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!validate()) return

    try {
      const payload = { ...form }
      const res = await api.post('/register', payload)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div>
      <h2>Register</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <input name="name" value={form.name} onChange={handleChange} />
        </div>
        <div>
          <label>Date of Birth</label>
          <input type="date" name="dob" value={form.dob} onChange={handleChange} />
        </div>
        <div>
          <label>Qualification</label>
          {qualificationOptions.map((opt) => (
            <label key={opt}>
              <input type="checkbox" name="qualification" value={opt} checked={form.qualification.includes(opt)} onChange={handleChange} />
              {opt}
            </label>
          ))}
        </div>
        <div>
          <label>Gender</label>
          <label>
            <input type="radio" name="gender" value="Male" checked={form.gender === 'Male'} onChange={handleChange} /> Male
          </label>
          <label>
            <input type="radio" name="gender" value="Female" checked={form.gender === 'Female'} onChange={handleChange} /> Female
          </label>
          <label>
            <input type="radio" name="gender" value="Other" checked={form.gender === 'Other'} onChange={handleChange} /> Other
          </label>
        </div>
        <div>
          <label>State</label>
          <select name="state" value={form.state} onChange={handleChange}>
            <option value="">Select state</option>
            {stateOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Address</label>
          <input name="address" value={form.address} onChange={handleChange} />
        </div>
        <div>
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} />
        </div>
        <div>
          <label>Phone Number</label>
          <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} />
        </div>
        <div>
          <label>Password</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} />
        </div>
        <div>
          <label>Re-password</label>
          <input name="rePassword" type="password" value={form.rePassword} onChange={handleChange} />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  )
}

export default RegisterForm
