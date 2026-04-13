"use client";
import { useState, useEffect } from 'react';

export default function Live() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [authorName, setAuthorName] = useState('طبيب مشارك');

  useEffect(() => {
    // Fetch initial messages
    const fetchQuestions = async () => {
      try {
        const res = await fetch('/api/questions');
        const data = await res.json();
        if (data.questions) {
          setMessages(data.questions);
        }
      } catch (err) {
        console.error('Failed to load QA');
      }
    };
    fetchQuestions();
    
    // Polling every 5 seconds for new questions
    const interval = setInterval(fetchQuestions, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!question) return;

    try {
      const res = await fetch('/api/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: question, author: authorName })
      });
      const data = await res.json();
      if (data.question) {
        setMessages([...messages, data.question]);
        setQuestion('');
      }
    } catch (err) {
      console.error('Failed to post question');
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      <div style={{ flex: '2 1 600px' }}>
        <h1 className="mb-3" style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ display: 'inline-block', width: '12px', height: '12px', background: 'var(--danger)', borderRadius: '50%', animation: 'pulse 2s infinite' }}></span>
          البث المباشر (Hybrid)
        </h1>
        <div className="glass-panel" style={{ padding: 0, overflow: 'hidden', height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
          <p style={{ color: '#666' }}>[Video Player Stream Placeholder]</p>
          <style>{`
            @keyframes pulse {
              0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
              70% { box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
              100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
            }
          `}</style>
        </div>
      </div>

      <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column' }}>
        <h2 className="mb-3" style={{ color: 'var(--secondary)' }}>ساحة النقاش (Q&A)</h2>
        <div className="glass-panel" style={{ flex: 1, marginBottom: '1rem', display: 'flex', flexDirection: 'column', height: '400px' }}>
          <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1rem', paddingRight: '0.5rem' }}>
            {messages.length === 0 ? (
               <p style={{color: 'var(--text-muted)'}}>لا يوجد أسئلة بعد، كن أول من يطرح سؤالاً!</p>
            ) : (
              messages.map(m => (
                <div key={m.id} style={{ marginBottom: '1rem', background: 'rgba(0,0,0,0.3)', padding: '0.8rem', borderRadius: '8px' }}>
                  <strong style={{ color: 'var(--primary)', fontSize: '0.9rem' }}>{m.author}</strong>
                  <p style={{ marginTop: '0.2rem' }}>{m.text}</p>
                </div>
              ))
            )}
          </div>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }} onSubmit={handleSend}>
            <input 
              type="text" 
              className="form-input" 
              placeholder="اسمك (اختياري)" 
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              style={{ padding: '0.5rem' }}
            />
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="اكتب سؤالك هنا..." 
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                style={{ flex: 1 }}
                required
              />
              <button className="btn-primary" type="submit">إرسال</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
