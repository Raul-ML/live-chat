import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './chatselection.module.css';
import { Button } from '../components/button';
import { joinRoomByShortId, createRoom } from '../api/rooms';
import { getToken, clearSession } from '../lib/auth';
import { useLobbySocket } from '../hooks/useLobbySocket';

export const Chatselection = () => {
  const navigate = useNavigate();
  const token = getToken()!;

  const rooms = useLobbySocket(token);
  const loaded = rooms.length > 0;

  const PLACEHOLDER_ROOMS = ['Public Room 1', 'Public Room 2', 'Public Room 3'];

  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joinShortId, setJoinShortId] = useState('');
  const [joinError, setJoinError] = useState<string | null>(null);
  const [createError, setCreateError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleLogout() {
    clearSession();
    navigate('/');
  }

  async function handleJoinPublic(shortId: string) {
    navigate(`/chat/${shortId}`);
  }

  async function handleJoinPrivate(e: React.FormEvent) {
    e.preventDefault();
    setJoinError(null);
    setLoading(true);
    try {
      const data = await joinRoomByShortId(joinShortId.trim(), token);
      navigate(`/chat/${data.room.short_id}`);
    } catch (err: any) {
      setJoinError(err.message ?? 'Sala no encontrada');
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateRoom() {
    setLoading(true);
    setCreateError(null);
    try {
      const room = await createRoom('Private Room', token);
      navigate(`/chat/${room.short_id}`);
    } catch (err: any) {
      setCreateError(err.message ?? 'No se pudo crear la sala');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.chatselection}>
      <button className={styles.back_home_button} onClick={handleLogout}>
        Logout
      </button>

      <div className={styles.chatselection_body}>
        <div className={styles.content}>
          <h1 className={styles.select_chat}>Select a Chatroom</h1>

          <h3 className={styles.public_title}>Public</h3>
          <div className={styles.rooms_list}>
            {!loaded
              ? PLACEHOLDER_ROOMS.map((name) => (
                  <div key={name} className={styles.room_row}>
                    <span />
                    <Button disabled>{name}</Button>
                    <div className={styles.room_count}>
                      <span>-/-</span>
                      <img src="/person-icon.png" alt="users" />
                    </div>
                  </div>
                ))
              : rooms.map((room) => {
                  const full = room.online >= room.max_users;
                  return (
                    <div key={room.short_id} className={styles.room_row}>
                      <span />
                      <Button onClick={() => handleJoinPublic(room.short_id)} disabled={full}>
                        {room.name}
                      </Button>
                      <div className={styles.room_count}>
                        <span>{room.online}/{room.max_users}</span>
                        <img src="/person-icon.png" alt="users" />
                      </div>
                    </div>
                  );
                })}
          </div>

          <h3 className={styles.private_title}>Private</h3>
          <div className={styles.private_buttons}>
            <Button onClick={handleCreateRoom} disabled={loading}>Create Chatroom</Button>
            <Button onClick={() => { setShowJoinModal(true); setJoinError(null); }}>Join Chatroom</Button>
          </div>
          {createError && <p className={styles.miss_alert_text}>{createError}</p>}
        </div>
      </div>

      {showJoinModal && (
        <div className={styles.popup_container}>
          <div className={styles.popup_join}>
            <h2 className={styles.insert_id}>Insert ChatRoom ID to join</h2>
            <form className={styles.join_form} onSubmit={handleJoinPrivate}>
              <input
                className={styles.id_input}
                placeholder="ID: aX9mK2"
                value={joinShortId}
                onChange={(e) => setJoinShortId(e.target.value)}
                required
              />
              {joinError && <p className={styles.miss_alert_text}>{joinError}</p>}
              <Button type="submit" variant="alt" disabled={loading}>
                Enter ChatRoom
              </Button>
            </form>
            <button
              type="button"
              className={styles.close_x}
              onClick={() => { setShowJoinModal(false); setJoinShortId(''); }}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
