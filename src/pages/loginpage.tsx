import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './loginpage.module.css';
import { login } from '../api/auth';
import { saveSession } from '../lib/auth';

export const Loginpage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    try {
      const data = await login(email, password);
      saveSession(data.token, data.user.username);
      navigate('/name');
    } catch (err: any) {
      setError(err.message ?? 'Error al iniciar sesión');
    }
  }

  return (
    <div className={styles.loginpage_body}>
      <h1 className={styles.title}>Please Login</h1>
      <form className={styles.form_register} onSubmit={handleLogin}>
        <div className={styles.username_form}>
          <label htmlFor="email">Email</label>
          <input
            className={styles.email_input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            id="email"
            type="email"
            placeholder="abc123@example.com"
            required
          />
        </div>
        <div className={styles.password_form}>
          <label htmlFor="password">Password</label>
          <input
            className={styles.password_input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            id="password"
            type="password"
            placeholder="Password"
            required
          />
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" className={styles.login_button}>Login</button>
      </form>
      <div className={styles.register_container}>
        <p className={styles.register_text}>Don't have an account?</p>
        <Link to="/register" className={styles.register_link}>Register</Link>
      </div>
    </div>
  );
};
