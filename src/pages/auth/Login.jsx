import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import api from '../../services/api';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await api.post('/auth/login', { email, password });
      // The API response contains { id, name, email, phone, token }
      const { id, name, token } = response.data;
      
      // Decode role from token payload since API response does not explicitly include it in the root
      const payload = JSON.parse(atob(token.split('.')[1]));
      const role = payload.role;

      setAuth({ id, email, name, role }, token);
      
      if (role === 'Admin') navigate('/admin');
      else if (role === 'Doctor') navigate('/doctor');
      else if (role === 'Merchant') navigate('/merchant');
      else navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to login');
    }
  };

  return (
    <div className="login-wrapper d-flex justify-center align-center">
       <div className="login-card shadow-lg">
           <h2 className="text-center mb-6">Teeth Platform</h2>
           {error && <div className="text-danger text-center mb-4">{error}</div>}
           <form onSubmit={handleLogin} className="d-flex flex-column gap-4">
             <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
             <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
             <button type="submit" className="btn-primary mt-2">Sign In</button>
           </form>
       </div>
    </div>
  )
}
