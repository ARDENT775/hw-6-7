import { useState } from 'react'

function App() {
  const [email, setEmail] = useState('eve.holt@reqres.in')
  const [password, setPassword] = useState('cityslicka')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('https://reqres.in/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': 'reqres-free-v1'
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await res.json();

      if (data.token) {
        localStorage.setItem('token', data.token);
        setMessage('Успешно');
      } else {
        setMessage(data.error || "Ошибка");
      }
    } catch (error) {
      setMessage(data.error || "Ошибка");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: 'center', marginTop: '100px' }}>
      <form style={{ width: '300px' }} onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
          type="email"
          placeholder='Email'
          value={email}
          onChange={(e) => setEmail(e.target.value)} />

        <input style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
          type="password"
          placeholder='Password'
          value={password}
          onChange={(e) => setPassword(e.target.value)} />

        <button style={{ width: '100%', padding: '10px' }} type="submit">Login</button>

        <p>{message}</p>
      </form>
    </div>
  )
}

export default App
