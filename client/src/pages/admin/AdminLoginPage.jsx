import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import Seo from '../../components/Seo';
import { useAuth } from '../../context/AuthContext';

function AdminLoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const nextPath = location.state?.from?.pathname || '/admin/dashboard';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await login(form.email, form.password);
      navigate(nextPath, { replace: true });
    } catch (loginError) {
      setError(loginError.response?.data?.message || 'Login failed. Check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Seo title="Admin Login" description="Secure administrator login for Bluehill CMS." noIndex />
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary to-secondary px-4">
        <form onSubmit={handleSubmit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-card">
          <h1 className="font-heading text-3xl font-bold text-primary">Bluehill CMS</h1>
          <p className="mt-2 text-sm text-slate-600">Sign in to manage school website content.</p>

          <div className="mt-6 space-y-4">
            <input
              type="email"
              required
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-4 py-3"
              placeholder="Email"
            />
            <input
              type="password"
              required
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-4 py-3"
              placeholder="Password"
            />

            <button type="submit" className="btn-primary w-full" disabled={submitting}>
              {submitting ? 'Signing In...' : 'Sign In'}
            </button>

            {error ? <p className="text-sm text-danger">{error}</p> : null}
          </div>
        </form>
      </div>
    </>
  );
}

export default AdminLoginPage;
