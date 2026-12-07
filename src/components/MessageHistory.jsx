function Message({ message }) {
  const alignmentClass = message.type === 'message' ? 'message-own' : 'message-' + message.type;

  return (
    <div className={`message-item ${alignmentClass}`}>
      <div className="message-header">
        <span className="message-author">{message.from.name}</span>
        <span className="message-time">{message.time}</span>
      </div>
      {message.type === 'typing' ? (
        <div className="typing-indicator">
          <span>печатает...</span>
          <span className="dots">&#8226;&#8226;&#8226;</span>
        </div>
      ) : (
        <div className="message-bubble">
          {message.text}
        </div>
      )}
    </div>
  );
}

export default function MessageHistory({ list = [] }) {
  if (!list.length) return null;

  return (
    <div className="chat-history">
      {list.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}
    </div>
  );
}
