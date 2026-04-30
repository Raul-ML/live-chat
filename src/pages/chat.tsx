import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './chat.module.css';
import { getRoomData, type Room, type Message } from '../api/rooms';
import { useChatSocket } from '../hooks/useChatSocket';
import { getToken, decodeToken } from '../lib/auth';

export const Chat = () => {
  const { id: shortId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const token = getToken()!;
  const currentUserId = decodeToken(token)?.id;

  const [room, setRoom] = useState<Room | null>(null);
  const [initialMessages, setInitialMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!shortId) return;
    getRoomData(shortId, token)
      .then((data) => {
        setRoom(data.room);
        setInitialMessages(data.messages);
        setReady(true);
      })
      .catch((err) => {
        setError(err.message ?? 'Sala no encontrada');
      });
  }, [shortId, token]);

  const { messages, onlineUsers, sendMessage, isFull } = useChatSocket({
    shortId: shortId ?? '',
    roomId: room?.id ?? 0,
    token,
    initialMessages,
    enabled: ready,
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function handleSend() {
    const content = inputValue.trim();
    if (!content) return;
    sendMessage(content);
    setInputValue('');
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  if (error || isFull) {
    return (
      <div className={styles.chat}>
        <div className={styles.chat_body}>
          <p style={{ color: 'red', marginTop: '20vh' }}>
            {isFull ? 'Esta sala está llena.' : error}
          </p>
          <button className={styles.back_button} onClick={() => navigate('/chatselection')}>
            BACK
          </button>
        </div>
      </div>
    );
  }

  if (!ready || !room) {
    return (
      <div className={styles.chat}>
        <div className={styles.chat_body} />
      </div>
    );
  }

  return (
    <div className={styles.chat}>
      <div className={styles.chat_body}>
        <div className={styles.room_info_bar}>
          <p className={styles.room_id_chip}>ID: {room.short_id}</p>
          <p className={styles.room_users_chip}>
            <img src="/person-icon.png" alt="users" />
            {onlineUsers.length}/{room.max_users}
          </p>
        </div>

        <button className={styles.back_button} onClick={() => navigate('/chatselection')}>
          BACK
        </button>

        <div className={styles.messages_container}>
          {messages.map((msg, index) => {
            const isOwn = msg.user_id === currentUserId;
            const prev = messages[index - 1];
            const isFirstInGroup = !prev || prev.user_id !== msg.user_id;
            return (
              <div
                key={msg.id}
                className={`${styles.message_wrapper} ${isOwn ? styles.own : ''}`}
              >
                {!isOwn && isFirstInGroup && (
                  <p className={styles.user_msg}>{msg.username}</p>
                )}
                <div className={`${styles.message} ${!isOwn ? styles.user : ''}`}>
                  {msg.content}
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        <form
          className={styles.form_send_msg}
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        >
          <textarea
            className={styles.input_send_msg}
            placeholder="Write a message..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button type="submit" className={styles.button_send_msg}>
            <img className={styles.img_send_msg} src="/send-icon2.png" alt="Send" />
          </button>
        </form>
      </div>
    </div>
  );
};
