import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './registerpage.module.css';
import { checkUsername, register } from '../api/auth';
import { saveSession } from '../lib/auth';

export const Registerpage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordRepeat, setPasswordRepeat] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [errorUsername, setErrorUsername] = useState<string | null>(null);
  const [usernameTimeout, setUsernameTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);

  function handleUsernameChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setUsername(value);
    if (usernameTimeout) clearTimeout(usernameTimeout);

    const timeout = setTimeout(async () => {
      try {
        const data = await checkUsername(value);
        setErrorUsername(data.exists ? 'Username ya existe' : null);
      } catch {
        setErrorUsername('Error comprobando username');
      }
    }, 500);

    setUsernameTimeout(timeout);
  }

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (password !== passwordRepeat) {
      setError('Las contraseñas no coinciden');
      return;
    }
    if (errorUsername) {
      setError('Corrige el username antes de continuar');
      return;
    }

    try {
      const data = await register(username, email, password);
      saveSession(data.token, data.user.username);
      navigate('/name');
    } catch (err: any) {
      setError(err.message ?? 'Error al registrarse');
    }
  }

  return (
    <div className={styles.registerpage_body}>
      <h1 className={styles.title}>Please Register</h1>
      <form className={styles.form_register} onSubmit={handleRegister}>
        <div className={styles.username_form}>
          <label htmlFor="username">Username</label>
          <input
            className={styles.username_input}
            value={username}
            onChange={handleUsernameChange}
            id="username"
            type="text"
            placeholder="Username"
            required
          />
        </div>
        {errorUsername && <p className={styles.error}>{errorUsername}</p>}
        <div className={styles.email_form}>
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
        <div className={styles.password_form_repeat}>
          <label htmlFor="password_repeat">Repeat Password</label>
          <input
            className={styles.password_input_repeat}
            value={passwordRepeat}
            onChange={(e) => setPasswordRepeat(e.target.value)}
            id="password_repeat"
            type="password"
            placeholder="Repeat Password"
            required
          />
        </div>
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" className={styles.register_button}>Register</button>
      </form>
      <div className={styles.login_container}>
        <p className={styles.login_text}>Already have an account?</p>
        <Link to="/" className={styles.login_link}>Login</Link>
      </div>
    </div>
  );
};
