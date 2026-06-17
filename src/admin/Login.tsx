import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Lock } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { signIn } from './auth';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) {
      setError(error.message);
      return;
    }
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 text-accent">
            <Lock size={24} />
          </div>
          <h1 className="font-serif font-bold text-text-heading text-2xl">Admin Sign In</h1>
          <p className="text-sm text-text-light font-sans mt-1">Ravi Portfolio</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-card p-6 space-y-4">
          <div>
            <label className="block text-sm font-sans font-medium text-text-heading mb-1">Email</label>
            <input
              type="email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2.5 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-sans font-medium text-text-heading mb-1">Password</label>
            <input
              type="password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2.5 rounded-lg border-2 border-gray-100 focus:border-accent focus:outline-none font-sans text-sm"
            />
          </div>
          {error && <p className="text-sm text-red-500 font-sans">{error}</p>}
          <Button type="submit" fullWidth disabled={loading}>
            {loading ? <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Signing in…</> : 'Sign In'}
          </Button>
        </form>
      </div>
    </div>
  );
}
