import { useState, useRef, useEffect, useCallback } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  Send, Bot, User, Loader, Sparkles, RefreshCw, Plus,
  MessageSquare, Trash2, ChevronLeft, Zap, Brain, AlertCircle
} from 'lucide-react';

// ── Suggested prompts ─────────────────────────────────────────────────────────
const SUGGESTED = [
  { label: 'Become a Data Scientist', icon: '📊' },
  { label: 'Best skills for cybersecurity?', icon: '🔐' },
  { label: 'Highest paying tech careers 2024', icon: '💰' },
  { label: 'Roadmap for ML Engineer', icon: '🤖' },
  { label: 'How to get into product management?', icon: '📦' },
  { label: 'Compare frontend vs backend careers', icon: '⚖️' },
];

// ── Markdown renderer ─────────────────────────────────────────────────────────
const MarkdownContent = ({ content }) => (
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    components={{
      code({ node, inline, className, children, ...props }) {
        return inline ? (
          <code className="bg-gray-100 text-blue-700 px-1.5 py-0.5 rounded text-xs font-mono" {...props}>
            {children}
          </code>
        ) : (
          <pre className="bg-gray-900 text-green-400 rounded-xl p-4 overflow-x-auto text-xs my-2">
            <code {...props}>{children}</code>
          </pre>
        );
      },
      p: ({ children }) => <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>,
      ul: ({ children }) => <ul className="list-disc list-inside space-y-1 mb-2">{children}</ul>,
      ol: ({ children }) => <ol className="list-decimal list-inside space-y-1 mb-2">{children}</ol>,
      li: ({ children }) => <li className="text-sm">{children}</li>,
      strong: ({ children }) => <strong className="font-bold text-gray-900">{children}</strong>,
      h1: ({ children }) => <h1 className="text-lg font-bold mb-2 text-gray-900">{children}</h1>,
      h2: ({ children }) => <h2 className="text-base font-bold mb-2 text-gray-900">{children}</h2>,
      h3: ({ children }) => <h3 className="text-sm font-bold mb-1 text-gray-800">{children}</h3>,
      blockquote: ({ children }) => (
        <blockquote className="border-l-4 border-blue-400 pl-3 italic text-gray-600 my-2">{children}</blockquote>
      ),
    }}
  >
    {content}
  </ReactMarkdown>
);

// ── Single chat message ───────────────────────────────────────────────────────
const ChatMessage = ({ msg, isStreaming }) => {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} animate-fade-in`}>
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${
        isUser ? 'bg-blue-600' : 'bg-gradient-to-br from-purple-500 to-blue-600'
      }`}>
        {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
      </div>

      <div className={`max-w-[82%] flex flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`rounded-2xl px-4 py-3 text-sm ${
          isUser
            ? 'bg-blue-600 text-white rounded-tr-sm'
            : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm shadow-sm'
        }`}>
          {isUser ? (
            <p className="leading-relaxed">{msg.content}</p>
          ) : (
            <div className="prose prose-sm max-w-none">
              <MarkdownContent content={msg.content} />
              {isStreaming && (
                <span className="inline-block w-2 h-4 bg-blue-500 animate-pulse ml-0.5 rounded-sm" />
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 px-1">
          <span className="text-xs text-gray-400">
            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          {msg.source && msg.source !== 'rule_based' && (
            <span className="badge bg-purple-50 text-purple-600 text-xs flex items-center gap-1">
              <Zap className="w-2.5 h-2.5" /> AI
            </span>
          )}
          {msg.ragUsed && (
            <span className="badge bg-green-50 text-green-600 text-xs flex items-center gap-1">
              <Brain className="w-2.5 h-2.5" /> RAG
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// ── Typing indicator ──────────────────────────────────────────────────────────
const TypingIndicator = () => (
  <div className="flex gap-3">
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center flex-shrink-0">
      <Bot className="w-4 h-4 text-white" />
    </div>
    <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
      <div className="flex gap-1 items-center h-4">
        {[0, 150, 300].map(delay => (
          <div key={delay} className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
            style={{ animationDelay: `${delay}ms` }} />
        ))}
      </div>
    </div>
  </div>
);

// ── Session list item ─────────────────────────────────────────────────────────
const SessionItem = ({ session, isActive, onClick, onDelete }) => (
  <div
    onClick={onClick}
    className={`group flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer transition-all ${
      isActive ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50 text-gray-700'
    }`}
  >
    <MessageSquare className="w-4 h-4 flex-shrink-0 opacity-60" />
    <span className="text-sm truncate flex-1">{session.title || 'New Conversation'}</span>
    <button
      onClick={(e) => { e.stopPropagation(); onDelete(session.sessionId); }}
      className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-50 hover:text-red-500 transition-all"
    >
      <Trash2 className="w-3 h-3" />
    </button>
  </div>
);

// ── Main ChatbotPage ──────────────────────────────────────────────────────────
const ChatbotPage = () => {
  const [messages, setMessages]         = useState([]);
  const [input, setInput]               = useState('');
  const [loading, setLoading]           = useState(false);
  const [streamingContent, setStreaming]= useState('');
  const [sessionId, setSessionId]       = useState(null);
  const [sessions, setSessions]         = useState([]);
  const [sidebarOpen, setSidebarOpen]   = useState(false);
  const [aiStatus, setAiStatus]         = useState(null);
  const [error, setError]               = useState('');
  const messagesEndRef = useRef(null);
  const inputRef       = useRef(null);
  const abortRef       = useRef(null);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingContent]);

  // Fetch AI status + sessions on mount
  useEffect(() => {
    axios.get('/api/chat/status').then(r => setAiStatus(r.data)).catch(() => {});
    axios.get('/api/chat/sessions').then(r => setSessions(r.data.sessions || [])).catch(() => {});
    // Welcome message
    setMessages([{
      role: 'assistant',
      content: `## 👋 Welcome to Career Pilot AI!

I'm your **AI-powered career intelligence assistant** — upgraded with:
- 🧠 **Contextual memory** across our conversation
- 📚 **RAG knowledge base** grounded in real career data
- 🤖 **Specialized agents** for career advice, skill gaps & roadmaps

**Ask me anything:**
- "How do I become a Data Scientist?"
- "What skills am I missing for a Cloud Architect role?"
- "Compare frontend vs backend career paths"
- "Create a 6-month learning roadmap for ML"`,
      timestamp: new Date(),
      source: 'system'
    }]);
  }, []);

  const sendMessage = useCallback(async (text) => {
    const messageText = (text || input).trim();
    if (!messageText || loading) return;

    setInput('');
    setError('');
    setLoading(true);

    const userMsg = { role: 'user', content: messageText, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);

    try {
      // Try streaming first if AI is available
      if (aiStatus?.aiEnabled) {
        setStreaming('');
        let accumulated = '';

        const response = await fetch('/api/chat/stream', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ message: messageText, sessionId })
        });

        if (!response.ok) throw new Error('Stream failed');

        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const text = decoder.decode(value);
          const lines = text.split('\n').filter(l => l.startsWith('data: '));

          for (const line of lines) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.type === 'start' && data.sessionId) setSessionId(data.sessionId);
              if (data.type === 'chunk') {
                accumulated += data.content;
                setStreaming(accumulated);
              }
              if (data.type === 'done') {
                setMessages(prev => [...prev, {
                  role: 'assistant', content: accumulated,
                  timestamp: new Date(), source: data.source,
                  ragUsed: data.ragUsed
                }]);
                setStreaming('');
                if (data.sessionId) {
                  setSessionId(data.sessionId);
                  // Refresh sessions list
                  axios.get('/api/chat/sessions').then(r => setSessions(r.data.sessions || [])).catch(() => {});
                }
              }
            } catch { /* skip malformed SSE */ }
          }
        }
      } else {
        // Non-streaming fallback
        const { data } = await axios.post('/api/chat/message', {
          message: messageText, sessionId
        });

        if (data.sessionId) setSessionId(data.sessionId);
        setMessages(prev => [...prev, {
          role: 'assistant', content: data.response,
          timestamp: new Date(), source: data.source, ragUsed: data.ragUsed
        }]);
        axios.get('/api/chat/sessions').then(r => setSessions(r.data.sessions || [])).catch(() => {});
      }
    } catch (err) {
      setError('Failed to get response. Please try again.');
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I'm having trouble connecting right now. Please make sure the backend server is running and try again.",
        timestamp: new Date(), source: 'error'
      }]);
    } finally {
      setLoading(false);
      setStreaming('');
      inputRef.current?.focus();
    }
  }, [input, loading, sessionId, aiStatus]);

  const startNewChat = () => {
    setSessionId(null);
    setMessages([{
      role: 'assistant',
      content: "Starting a fresh conversation! What career topic would you like to explore?",
      timestamp: new Date(), source: 'system'
    }]);
    setSidebarOpen(false);
  };

  const loadSession = async (sid) => {
    try {
      const { data } = await axios.get(`/api/chat/sessions/${sid}`);
      setSessionId(sid);
      setMessages(data.session.messages.map(m => ({
        role: m.role, content: m.content,
        timestamp: m.timestamp, source: m.metadata?.model,
        ragUsed: m.metadata?.ragUsed
      })));
      setSidebarOpen(false);
    } catch { setError('Failed to load session'); }
  };

  const deleteSession = async (sid) => {
    try {
      await axios.delete(`/api/chat/sessions/${sid}`);
      setSessions(prev => prev.filter(s => s.sessionId !== sid));
      if (sessionId === sid) startNewChat();
    } catch { setError('Failed to delete session'); }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 flex">
      {/* ── Sidebar ── */}
      <div className={`${sidebarOpen ? 'w-72' : 'w-0'} transition-all duration-300 overflow-hidden bg-white border-r border-gray-100 flex flex-col`}>
        <div className="p-4 border-b border-gray-100">
          <button onClick={startNewChat} className="btn-primary w-full flex items-center justify-center gap-2 text-sm py-2.5">
            <Plus className="w-4 h-4" /> New Conversation
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide px-2 mb-2">Recent</p>
          {sessions.length === 0 ? (
            <p className="text-xs text-gray-400 px-2">No conversations yet</p>
          ) : sessions.map(s => (
            <SessionItem key={s.sessionId} session={s}
              isActive={s.sessionId === sessionId}
              onClick={() => loadSession(s.sessionId)}
              onDelete={deleteSession} />
          ))}
        </div>
      </div>

      {/* ── Main chat area ── */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
              {sidebarOpen ? <ChevronLeft className="w-5 h-5 text-gray-600" /> : <MessageSquare className="w-5 h-5 text-gray-600" />}
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gradient-to-br from-purple-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-gray-900 text-sm">Career Pilot AI</h1>
                <div className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${aiStatus?.aiEnabled ? 'bg-green-500' : 'bg-yellow-500'} animate-pulse`} />
                  <span className="text-xs text-gray-500">
                    {aiStatus?.aiEnabled ? `${aiStatus.model} · RAG enabled` : 'Smart mode · RAG enabled'}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <button onClick={startNewChat} className="btn-secondary flex items-center gap-2 text-sm py-2">
            <RefreshCw className="w-3.5 h-3.5" /> New Chat
          </button>
        </div>

        {/* Error banner */}
        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-100 text-red-700 rounded-xl p-3 mb-4 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {error}
            <button onClick={() => setError('')} className="ml-auto text-red-400 hover:text-red-600">✕</button>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-5 space-y-5" style={{ maxHeight: '520px' }}>
            {messages.map((msg, i) => (
              <ChatMessage key={i} msg={msg} isStreaming={false} />
            ))}

            {/* Streaming message */}
            {streamingContent && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="max-w-[82%] bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm text-sm text-gray-800">
                  <div className="prose prose-sm max-w-none">
                    <MarkdownContent content={streamingContent} />
                    <span className="inline-block w-2 h-4 bg-blue-500 animate-pulse ml-0.5 rounded-sm" />
                  </div>
                </div>
              </div>
            )}

            {loading && !streamingContent && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested prompts (only when no messages from user yet) */}
          {messages.filter(m => m.role === 'user').length === 0 && (
            <div className="px-5 pb-3 border-t border-gray-50">
              <p className="text-xs text-gray-400 mb-2 mt-3 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Try asking:
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED.map(s => (
                  <button key={s.label} onClick={() => sendMessage(s.label)}
                    className="text-xs bg-gray-50 border border-gray-200 text-gray-600 px-3 py-1.5 rounded-full hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition-all">
                    {s.icon} {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-gray-100 p-4">
            <div className="flex gap-3">
              <textarea
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about careers, skills, roadmaps, salary..."
                rows={1}
                className="flex-1 resize-none input-field py-3 min-h-[46px] max-h-32"
                style={{ height: 'auto' }}
                onInput={e => { e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 128) + 'px'; }}
                disabled={loading}
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || loading}
                className="btn-primary px-4 self-end flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? <Loader className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">
              Shift+Enter for new line · Powered by {aiStatus?.aiEnabled ? 'OpenAI GPT + RAG' : 'Smart AI + RAG Knowledge Base'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;
