import { useState } from 'react';
import { useAuth } from './AuthContext';

export default function Login() {
console.log('Login component rendered');
const { state, dispatch } = useAuth();
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');

async function handleSubmit(e: React.FormEvent) {
e.preventDefault();
dispatch({ type: 'START_LOGIN' });
try {
const res = await fetch(
`http://localhost:4000/users?email=${email}`
);
const users = await res.json();
if (users.length === 0 || users[0].password !== password) {
dispatch({ type: 'LOGIN_FAILURE', payload: 'Email ou mot de passe incorrect' });
return;
}
const { password: _, ...user } = users[0];
dispatch({ type: 'LOGIN_SUCCESS', payload: user });
} catch {
dispatch({ type: 'LOGIN_FAILURE', payload: 'Erreur de connexion au serveur' });
}
}

return (
<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f0f0f0' }}>
<div style={{ background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
<h1>TaskFlow</h1>
<p>Connectez-vous pour continuer</p>
{state.error && <div style={{ color: 'red', marginBottom: '1rem' }}>{state.error}</div>}
<form onSubmit={handleSubmit}>
<input
type="email"
placeholder="Email"
value={email}
onChange={e => setEmail(e.target.value)}
style={{ display: 'block', marginBottom: '1rem', padding: '0.5rem', width: '100%' }}
required
/>
<input
type="password"
placeholder="Mot de passe"
value={password}
onChange={e => setPassword(e.target.value)}
style={{ display: 'block', marginBottom: '1rem', padding: '0.5rem', width: '100%' }}
required
/>
<button
type="submit"
disabled={state.loading}
style={{ padding: '0.5rem 1rem', background: '#1B8C3E', color: 'white', border: 'none', borderRadius: '4px' }}
>
{state.loading ? 'Connexion...' : 'Se connecter'}
</button>
</form>
</div>
</div>
);
}