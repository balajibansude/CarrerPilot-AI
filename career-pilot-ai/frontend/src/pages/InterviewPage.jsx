import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  Mic, Clock, ChevronRight, CheckCircle, XCircle, Award,
  BarChart2, BookOpen, Loader, AlertCircle, Play, RotateCcw,
  Target, TrendingUp, Star, ArrowRight
} from 'lucide-react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

const ROLES = [
  { value: 'Frontend Developer',  icon: '⚛️', level: 'junior' },
  { value: 'Backend Developer',   icon: '🟢', level: 'junior' },
  { value: 'Full Stack Developer',icon: '🔄', level: 'mid' },
  { value: 'Data Scientist',      icon: '📊', level: 'junior' },
  { value: 'ML Engineer',         icon: '🤖', level: 'mid' },
  { value: 'DevOps Engineer',     icon: '☁️', level: 'mid' },
  { value: 'Cybersecurity Analyst',icon: '🔐', level: 'junior' },
  { value: 'Software Engineer',   icon: '💻', level: 'junior' },
];

// ── Setup Screen ──────────────────────────────────────────────────────────────
const SetupScreen = ({ onStart, loading }) => {
  const [role, setRole]   = useState('');
  const [level, setLevel] = useState('junior');
  const [type, setType]   = useState('mixed');
  const [count, setCount] = useState(8);

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Mic className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Mock Interview</h1>
        <p className="text-gray-500">Practice with AI-generated questions and get instant feedback</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
        {/* Role selection */}
        <div>
          <label className="label">Select Role *</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {ROLES.map(r => (
              <button key={r.value} onClick={() => { setRole(r.value); setLevel(r.level); }}
                className={`p-3 rounded-xl border-2 text-xs font-medium transition-all ${
                  role === r.value ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-100 hover:border-blue-200 text-gray-600'
                }`}>
                <div className="text-xl mb-1">{r.icon}</div>
                {r.value}
              </button>
            ))}
          </div>
        </div>

        {/* Level */}
        <div>
          <label className="label">Experience Level</label>
          <div className="flex gap-2">
            {['junior', 'mid', 'senior'].map(l => (
              <button key={l} onClick={() => setLevel(l)}
                className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-medium capitalize transition-all ${
                  level === l ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-100 text-gray-600 hover:border-blue-200'
                }`}>
                {l === 'junior' ? '🌱' : l === 'mid' ? '⚡' : '🏆'} {l}
              </button>
            ))}
          </div>
        </div>

        {/* Type */}
        <div>
          <label className="label">Interview Type</label>
          <div className="flex gap-2">
            {[
              { v: 'mixed', label: 'Mixed', icon: '🔄' },
              { v: 'technical', label: 'Technical', icon: '💻' },
              { v: 'hr', label: 'HR/Behavioral', icon: '🤝' }
            ].map(t => (
              <button key={t.v} onClick={() => setType(t.v)}
                className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                  type === t.v ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-100 text-gray-600 hover:border-blue-200'
                }`}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Question count */}
        <div>
          <label className="label">Number of Questions: <span className="text-blue-600 font-bold">{count}</span></label>
          <input type="range" min={3} max={12} value={count} onChange={e => setCount(+e.target.value)}
            className="w-full accent-blue-600" />
          <div className="flex justify-between text-xs text-gray-400 mt-1"><span>3 (Quick)</span><span>12 (Full)</span></div>
        </div>

        <button
          onClick={() => onStart({ role, level, type, totalQuestions: count })}
          disabled={!role || loading}
          className="btn-primary w-full flex items-center justify-center gap-2 py-3.5 disabled:opacity-50"
        >
          {loading ? <><Loader className="w-4 h-4 animate-spin" /> Generating Questions...</> : <><Play className="w-4 h-4" /> Start Interview</>}
        </button>
      </div>
    </div>
  );
};

// ── Interview Screen ──────────────────────────────────────────────────────────
const InterviewScreen = ({ session, onAnswer, onComplete, loading }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answer, setAnswer]         = useState('');
  const [timeLeft, setTimeLeft]     = useState(null);
  const [feedback, setFeedback]     = useState(null);
  const [answered, setAnswered]     = useState([]);
  const timerRef = useRef(null);

  const currentQ = session.questions[currentIdx];
  const progress = ((currentIdx) / session.questions.length) * 100;

  useEffect(() => {
    if (currentQ) {
      setTimeLeft(currentQ.expectedTime || 120);
      setAnswer('');
      setFeedback(null);
    }
  }, [currentIdx]);

  useEffect(() => {
    if (timeLeft === null) return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); return 0; } return t - 1; });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [timeLeft]);

  const handleSubmitAnswer = async () => {
    clearInterval(timerRef.current);
    const result = await onAnswer({ questionIndex: currentIdx, answer, timeSpentSecs: (currentQ.expectedTime || 120) - timeLeft });
    if (result) {
      setFeedback(result);
      setAnswered(prev => [...prev, currentIdx]);
    }
  };

  const handleNext = () => {
    if (currentIdx < session.questions.length - 1) {
      setCurrentIdx(i => i + 1);
    } else {
      onComplete();
    }
  };

  const mins = Math.floor((timeLeft || 0) / 60);
  const secs = ((timeLeft || 0) % 60).toString().padStart(2, '0');
  const isTimeWarning = timeLeft !== null && timeLeft < 30;

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-5 text-white mb-6 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-blue-100 text-sm">{session.config.role} · {session.config.level}</p>
            <p className="font-bold">Question {currentIdx + 1} of {session.questions.length}</p>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl font-mono font-bold ${isTimeWarning ? 'bg-red-500' : 'bg-white/20'}`}>
            <Clock className="w-4 h-4" /> {mins}:{secs}
          </div>
        </div>
        <div className="h-2 bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex gap-1 mt-2">
          {session.questions.map((_, i) => (
            <div key={i} className={`flex-1 h-1 rounded-full ${
              i < currentIdx ? 'bg-green-400' : i === currentIdx ? 'bg-white' : 'bg-white/30'
            }`} />
          ))}
        </div>
      </div>

      {/* Question card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
        <div className="flex items-start gap-3 mb-5">
          <div className={`badge text-xs ${currentQ?.type === 'technical' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
            {currentQ?.type === 'technical' ? '💻 Technical' : '🤝 HR/Behavioral'}
          </div>
          <div className={`badge text-xs ${currentQ?.difficulty === 'hard' ? 'bg-red-100 text-red-700' : currentQ?.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
            {currentQ?.difficulty}
          </div>
          <span className="badge bg-gray-100 text-gray-600 text-xs">{currentQ?.topic}</span>
        </div>

        <h2 className="text-lg font-semibold text-gray-900 mb-5 leading-relaxed">{currentQ?.question}</h2>

        {!feedback ? (
          <>
            <textarea
              value={answer}
              onChange={e => setAnswer(e.target.value)}
              placeholder="Type your answer here... Be specific and use examples from your experience."
              rows={5}
              className="input-field resize-none mb-4"
              disabled={loading}
            />
            <button
              onClick={handleSubmitAnswer}
              disabled={!answer.trim() || loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? <><Loader className="w-4 h-4 animate-spin" /> Evaluating...</> : <><CheckCircle className="w-4 h-4" /> Submit Answer</>}
            </button>
          </>
        ) : (
          <div className="space-y-4 animate-fade-in">
            {/* Score */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Overall', val: feedback.score },
                { label: 'Technical', val: feedback.technicalAccuracy },
                { label: 'Communication', val: feedback.communication }
              ].map(({ label, val }) => (
                <div key={label} className={`rounded-xl p-3 text-center ${val >= 7 ? 'bg-green-50' : val >= 5 ? 'bg-yellow-50' : 'bg-red-50'}`}>
                  <div className={`text-2xl font-bold ${val >= 7 ? 'text-green-600' : val >= 5 ? 'text-yellow-600' : 'text-red-500'}`}>{val}/10</div>
                  <div className="text-xs text-gray-500">{label}</div>
                </div>
              ))}
            </div>

            {/* Feedback */}
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-sm font-semibold text-blue-700 mb-1">💡 AI Feedback</p>
              <p className="text-sm text-blue-800">{feedback.feedback}</p>
            </div>

            {/* Ideal answer */}
            {feedback.idealAnswer && (
              <div className="bg-green-50 rounded-xl p-4">
                <p className="text-sm font-semibold text-green-700 mb-1">✅ Ideal Answer</p>
                <p className="text-sm text-green-800">{feedback.idealAnswer}</p>
              </div>
            )}

            {/* Follow-up */}
            {feedback.followUpQuestion && (
              <div className="bg-purple-50 rounded-xl p-3">
                <p className="text-xs font-semibold text-purple-600 mb-1">🔄 Follow-up Question</p>
                <p className="text-sm text-purple-700 italic">"{feedback.followUpQuestion}"</p>
              </div>
            )}

            <button onClick={handleNext} className="btn-primary w-full flex items-center justify-center gap-2">
              {currentIdx < session.questions.length - 1 ? <><ChevronRight className="w-4 h-4" /> Next Question</> : <><Award className="w-4 h-4" /> Finish & Get Report</>}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ── Report Screen ─────────────────────────────────────────────────────────────
const ReportScreen = ({ report, config, onRetry }) => {
  const radarData = report?.scoreBreakdown ? [
    { subject: 'Technical',     A: report.scoreBreakdown.technical },
    { subject: 'Communication', A: report.scoreBreakdown.communication },
    { subject: 'Problem Solving',A: report.scoreBreakdown.problemSolving },
    { subject: 'Confidence',    A: report.scoreBreakdown.confidence },
    { subject: 'Clarity',       A: report.scoreBreakdown.clarity }
  ] : [];

  const perfColor = report?.performanceLevel === 'excellent' ? 'from-green-500 to-emerald-600'
    : report?.performanceLevel === 'good' ? 'from-blue-500 to-blue-600'
    : report?.performanceLevel === 'average' ? 'from-yellow-500 to-orange-500'
    : 'from-red-500 to-red-600';

  const perfEmoji = { excellent: '🏆', good: '👍', average: '📈', poor: '📚' }[report?.performanceLevel] || '📊';

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      {/* Score banner */}
      <div className={`bg-gradient-to-br ${perfColor} rounded-2xl p-8 text-white text-center mb-6 shadow-xl`}>
        <div className="text-5xl mb-3">{perfEmoji}</div>
        <h2 className="text-2xl font-bold mb-1 capitalize">{report?.performanceLevel} Performance</h2>
        <p className="text-white/80 text-sm mb-4">{config?.role} · {config?.level} level</p>
        <div className="text-6xl font-bold">{report?.overallScore}<span className="text-3xl text-white/70">/100</span></div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Radar chart */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-blue-600" /> Score Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
              <Radar name="Score" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-bold text-gray-900 mb-3">📋 Summary</h3>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">{report?.summary}</p>
          <div className="space-y-2">
            {report?.strengths?.slice(0, 2).map((s, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-green-700 bg-green-50 rounded-lg p-2">
                <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" /> {s}
              </div>
            ))}
            {report?.weaknesses?.slice(0, 2).map((w, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-red-700 bg-red-50 rounded-lg p-2">
                <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" /> {w}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Topics to study */}
      {report?.topicsToStudy?.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-purple-600" /> Topics to Study
          </h3>
          <div className="flex flex-wrap gap-2">
            {report.topicsToStudy.map((t, i) => (
              <span key={i} className="badge bg-purple-50 text-purple-700 text-sm py-1.5 px-3">{t}</span>
            ))}
          </div>
        </div>
      )}

      {/* Next steps */}
      {report?.nextSteps?.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 rounded-2xl p-5 mb-6">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <ArrowRight className="w-4 h-4 text-blue-600" /> Next Steps
          </h3>
          <div className="space-y-2">
            {report.nextSteps.map((s, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">{i+1}</span>
                {s}
              </div>
            ))}
          </div>
        </div>
      )}

      <button onClick={onRetry} className="btn-primary w-full flex items-center justify-center gap-2">
        <RotateCcw className="w-4 h-4" /> Start New Interview
      </button>
    </div>
  );
};

// ── Main InterviewPage ────────────────────────────────────────────────────────
const InterviewPage = () => {
  const [screen, setScreen]   = useState('setup');   // setup | interview | report
  const [session, setSession] = useState(null);
  const [report, setReport]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const handleStart = async (config) => {
    setLoading(true); setError('');
    try {
      const { data } = await axios.post('/api/interview/start', config);
      setSession(data);
      setScreen('interview');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to start interview. Please try again.');
    } finally { setLoading(false); }
  };

  const handleAnswer = async ({ questionIndex, answer, timeSpentSecs }) => {
    setLoading(true);
    try {
      const { data } = await axios.post(`/api/interview/${session.sessionId}/answer`, {
        questionIndex, answer, timeSpentSecs
      });
      return data.evaluation;
    } catch (err) {
      setError('Failed to evaluate answer.');
      return null;
    } finally { setLoading(false); }
  };

  const handleComplete = async () => {
    setLoading(true);
    try {
      const { data } = await axios.post(`/api/interview/${session.sessionId}/complete`);
      setReport(data.report);
      setScreen('report');
    } catch (err) {
      setError('Failed to generate report.');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-blue-50 to-purple-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
            <button onClick={() => setError('')} className="ml-auto">✕</button>
          </div>
        )}

        {screen === 'setup'     && <SetupScreen onStart={handleStart} loading={loading} />}
        {screen === 'interview' && session && (
          <InterviewScreen session={session} onAnswer={handleAnswer} onComplete={handleComplete} loading={loading} />
        )}
        {screen === 'report'    && report && (
          <ReportScreen report={report} config={session?.config} onRetry={() => { setScreen('setup'); setSession(null); setReport(null); }} />
        )}
      </div>
    </div>
  );
};

export default InterviewPage;
