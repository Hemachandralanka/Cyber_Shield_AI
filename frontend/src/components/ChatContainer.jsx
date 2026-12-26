import React, { useEffect, useRef } from 'react';
import './ChatContainer.css';

const ChatContainer = ({ messages }) => {
    const scrollRef = useRef(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    return (
        <div className="chat-viewport" ref={scrollRef}>
            <div className="messages-list">
                {messages.map((m, i) => (
                    <div key={i} className={`message-wrapper ${m.sender}`}>
                        <div className={`message-bubble ${m.sender} ${m.isSystem ? 'system' : ''}`}>
                            {m.text}
                            {m.options && (
                                <div className="options-grid">
                                    {m.options.map((opt, idx) => (
                                        <button key={idx} onClick={() => opt.action()} className="opt-btn">
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ChatContainer;
