import MessageHistory from './components/MessageHistory';
import messagesData from './data/chat.json';

export default function App() {
  return (
    <div className="chat-container">
      <MessageHistory list={messagesData} />
    </div>
  );
}
