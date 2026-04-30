import { useNavigate } from 'react-router-dom';
import styles from './namepage.module.css';
import { Button } from '../components/button';
import { decodeToken, getToken } from '../lib/auth';

export const Namepage = () => {
  const navigate = useNavigate();
  const token = getToken();
  const username = token ? (decodeToken(token)?.username ?? 'Unknown') : 'Unknown';

  return (
    <div className={styles.namepage_body}>
      <div className={styles.titles}>
        <h1 className={styles.main_title_welcome}>Welcome to</h1>
        <h1 className={styles.main_title_livechat}>Raul's LiveChat</h1>
      </div>
      <div className={styles.welcome}>
        <h2 className={styles.subtitle}>Welcome back</h2>
        <div className={styles.name_exclamation}>
          <span className={styles.name}>{username}</span>
          <p className={styles.exclamation}>!</p>
        </div>
      </div>
      <Button onClick={() => navigate('/chatselection')}>Start LiveChat</Button>
    </div>
  );
};
