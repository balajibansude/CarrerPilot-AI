import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Brain, CheckCircle, XCircle, ChevronRight, RotateCcw, Trophy,
  Target, Loader, AlertCircle, BookOpen, TrendingUp, Map,
  Lightbulb, ChevronDown, ChevronUp, Star, Zap, AlertTriangle,
  ArrowRight, Award, BarChart2
} from 'lucide-react';

// ─── Constants ────────────────────────────────────────────────────────────────
const CATEGORY_META = {
  Engineering:   { icon: '⚙️', color: 'from-blue-500 to-blue-600',    bg: 'bg-blue-50',    text: 'text-blue-700',    border: 'border-blue-200' },
  Medical:       { icon: '🏥', color: 'from-red-500 to-red-600',      bg: 'bg-red-50',     text: 'text-red-700',     border: 'border-red-200' },
  Business:      { icon: '💼', color: 'from-green-500 to-green-600',  bg: 'bg-green-50',   text: 'text-green-700',   border: 'border-green-200' },
  Cybersecurity: { icon: '🔐', color: 'from-purple-500 to-purple-600',bg: 'bg-purple-50',  text: 'text-purple-700',  border: 'border-purple-200' },
  Arts:          { icon: '🎨', color: 'from-pink-500 to-pink-600',    bg: 'bg-pink-50',    text: 'text-pink-700',    border: 'border-pink-200' },
};

const PERF_STYLES = {
  green:  { bg: 'from-green-500 to-emerald-600',  badge: 'bg-green-100 text-green-800',  bar: 'bg-green-500' },
  yellow: { bg: 'from-yellow-500 to-orange-500',  badge: 'bg-yellow-100 text-yellow-800',bar: 'bg-yellow-500' },
  red:    { bg: 'from-red-500 to-red-600',         badge: 'bg-red-100 text-red-800',      bar: 'bg-red-500' },
};

// ─── Animated Progress Bar ────────────────────────────────────────────────────
const AnimatedBar = ({ pct, color = 'bg-blue-500', height = 'h-3' }) => {
  const [w, setW] = useState(0);
  useEffect(() => { const t = setTimeout(() => setW(pct), 300); return () => clearTimeout(t); }, [pct]);
  return (
    <div className={`${height} bg-gray-100 rounded-full overflow-hidden`}>
      <div className={`h-full ${color} rounded-full transition-all duration-1000 ease-out`} style={{ width: `${w}%` }} />
    </div>
  );
};

// ─── Category Selection ───────────────────────────────────────────────────────
const CategorySelect = ({ categories, onSelect }) => (
  <div className="animate-fade-in">
    <div className="text-center mb-10">
      <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
        <Brain className="w-8 h-8 text-white" />
      </div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Knowledge Test</h1>
      <p className="text-gray-500 text-lg">Choose a domain · Answer 5 MCQs · Get your full career analysis</p>
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {categories.map(({ name, description }) => {
        const meta = CATEGORY_META[name] || CATEGORY_META.Engineering;
        return (
          <button key={name} onClick={() => onSelect(name)}
            className="group bg-white rounded-2xl border-2 border-gray-100 p-6 text-left hover:border-blue-300 hover:shadow-lg transition-all duration-200 active:scale-95">
            <div className={`w-14 h-14 bg-gradient-to-br ${meta.color} rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-md group-hover:scale-110 transition-transform`}>
              {meta.icon}
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-1">{name}</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">{description}</p>
            <div className="flex items-center gap-2 text-blue-600 text-sm font-semibold">
              Start Test <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        );
      })}
    </div>
    <p className="text-center text-xs text-gray-400 mt-8">
      After the test you'll get: Score · Mistake Analysis · Skill Gap · Personalized Roadmap · Learning Resources
    </p>
  </div>
);

// ─── Quiz Screen ──────────────────────────────────────────────────────────────
const QuizScreen = ({ category, questions, onSubmit }) => {
  const [answers, setAnswers] = useState({});
  const [current, setCurrent] = useState(0);
  const [error, setError] = useState('');
  const meta = CATEGORY_META[category] || CATEGORY_META.Engineering;
  const total = questions.length;
  const answered = Object.keys(answers).length;
  const q = questions[current];
  const letters = ['A', 'B', 'C', 'D'];

  const handleSelect = (opt) => { setAnswers(p => ({ ...p, [current]: opt })); setError(''); };

  const handleNext = () => {
    if (!answers[current]) { setError('Please select an answer to continue.'); return; }
    setError(''); setCurrent(c => c + 1);
  };

  const handleSubmit = () => {
    if (answered < total) { setError('Please answer all questions before submitting.'); return; }
    onSubmit(questions.map((_, i) => ({ questionIndex: i, selectedAnswer: answers[i] })));
  };

  return (
    <div className="max-w-2xl mx-auto animate-slide-up">
      {/* Header */}
      <div className={`bg-gradient-to-r ${meta.color} rounded-2xl p-5 text-white mb-6 shadow-lg`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{meta.icon}</span>
            <span className="font-bold text-lg">{category} Test</span>
          </div>
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">{current + 1} / {total}</span>
        </div>
        <div className="h-2 bg-white/30 rounded-full overflow-hidden">
          <div className="h-full bg-white rounded-full transition-all duration-500" style={{ width: `${((current + 1) / total) * 100}%` }} />
        </div>
        <div className="flex justify-between text-xs text-white/70 mt-1">
          <span>{answered} answered</span><span>{total - answered} remaining</span>
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-4">
        <div className="flex items-start gap-3 mb-6">
          <div className={`w-8 h-8 bg-gradient-to-br ${meta.color} rounded-lg flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
            {current + 1}
          </div>
          <h2 className="text-lg font-semibold text-gray-900 leading-relaxed">{q.question}</h2>
        </div>
        <div className="space-y-3">
          {q.options.map((opt, i) => {
            const sel = answers[current] === opt;
            return (
              <label key={i} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-150 ${sel ? 'border-blue-500 bg-blue-50' : 'border-gray-100 hover:border-blue-200 hover:bg-gray-50'}`}>
                <input type="radio" name={`q${current}`} value={opt} checked={sel} onChange={() => handleSelect(opt)} className="sr-only" />
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 transition-colors ${sel ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                  {letters[i]}
                </div>
                <span className={`font-medium ${sel ? 'text-blue-700' : 'text-gray-700'}`}>{opt}</span>
                {sel && <CheckCircle className="w-5 h-5 text-blue-600 ml-auto flex-shrink-0" />}
              </label>
            );
          })}
        </div>
        {error && (
          <div className="flex items-center gap-2 mt-4 text-red-600 text-sm bg-red-50 rounded-xl p-3">
            <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
          </div>
        )}
      </div>

      {/* Nav */}
      <div className="flex gap-3">
        {current > 0 && <button onClick={() => setCurrent(c => c - 1)} className="btn-secondary flex-1">← Previous</button>}
        {current < total - 1
          ? <button onClick={handleNext} className="btn-primary flex-1 flex items-center justify-center gap-2">Next <ChevronRight className="w-4 h-4" /></button>
          : <button onClick={handleSubmit} disabled={answered < total} className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50"><CheckCircle className="w-4 h-4" /> Submit Test</button>
        }
      </div>
      <div className="flex justify-center gap-2 mt-4">
        {questions.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all ${i === current ? 'bg-blue-600 scale-125' : answers[i] ? 'bg-green-500' : 'bg-gray-200'}`} />
        ))}
      </div>
    </div>
  );
};

// ─── Score Summary Card ───────────────────────────────────────────────────────
const ScoreSummary = ({ score, total, percentage, performanceLevel }) => {
  const style = PERF_STYLES[performanceLevel?.color] || PERF_STYLES.yellow;
  const emoji = performanceLevel?.emoji || '⚡';

  return (
    <div className={`bg-gradient-to-br ${style.bg} rounded-2xl p-8 text-white text-center shadow-xl mb-6`}>
      <div className="text-5xl mb-3">{emoji}</div>
      <h2 className="text-3xl font-bold mb-1">{performanceLevel?.label || 'Result'}</h2>
      <p className="text-white/80 text-sm mb-6">Performance Level</p>
      <div className="flex items-center justify-center gap-8">
        <div>
          <div className="text-5xl font-bold">{score}<span className="text-2xl text-white/70">/{total}</span></div>
          <p className="text-white/70 text-sm mt-1">Correct Answers</p>
        </div>
        <div className="w-px h-16 bg-white/30" />
        <div>
          <div className="text-5xl font-bold">{percentage}<span className="text-2xl text-white/70">%</span></div>
          <p className="text-white/70 text-sm mt-1">Score</p>
        </div>
      </div>
      {/* Score bar */}
      <div className="mt-6 bg-white/20 rounded-full h-3 overflow-hidden">
        <div className="h-full bg-white rounded-full transition-all duration-1000" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
};

// ─── Skill Gap Analysis ───────────────────────────────────────────────────────
const SkillGapSection = ({ skillBreakdown, weakSkills, strongSkills }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-5">
    <h3 className="font-bold text-gray-900 text-lg mb-1 flex items-center gap-2">
      <BarChart2 className="w-5 h-5 text-blue-600" /> Skill Gap Analysis
    </h3>
    <p className="text-gray-400 text-sm mb-5">Your performance broken down by skill area</p>

    <div className="space-y-4 mb-6">
      {skillBreakdown.map(({ skill, correct, total, percentage, status }) => (
        <div key={skill}>
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${status === 'strong' ? 'bg-green-500' : status === 'weak' ? 'bg-red-500' : 'bg-yellow-500'}`} />
              <span className="text-sm font-semibold text-gray-700">{skill}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">{correct}/{total}</span>
              <span className={`badge text-xs ${status === 'strong' ? 'bg-green-100 text-green-700' : status === 'weak' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {status === 'strong' ? '✓ Strong' : status === 'weak' ? '✗ Weak' : '~ Partial'}
              </span>
            </div>
          </div>
          <AnimatedBar pct={percentage} color={status === 'strong' ? 'bg-green-500' : status === 'weak' ? 'bg-red-400' : 'bg-yellow-400'} />
        </div>
      ))}
    </div>

    <div className="grid sm:grid-cols-2 gap-4">
      {weakSkills.length > 0 && (
        <div className="bg-red-50 border border-red-100 rounded-xl p-4">
          <p className="text-sm font-bold text-red-700 mb-2 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" /> Needs Improvement
          </p>
          <div className="space-y-1">
            {weakSkills.map(s => (
              <div key={s} className="flex items-center gap-2 text-sm text-red-600">
                <XCircle className="w-3.5 h-3.5 flex-shrink-0" /> {s}
              </div>
            ))}
          </div>
        </div>
      )}
      {strongSkills.length > 0 && (
        <div className="bg-green-50 border border-green-100 rounded-xl p-4">
          <p className="text-sm font-bold text-green-700 mb-2 flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4" /> Your Strengths
          </p>
          <div className="space-y-1">
            {strongSkills.map(s => (
              <div key={s} className="flex items-center gap-2 text-sm text-green-600">
                <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" /> {s}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

// ─── Mistake Analysis ─────────────────────────────────────────────────────────
const MistakeAnalysis = ({ wrongAnswers }) => {
  const [expanded, setExpanded] = useState({});
  if (!wrongAnswers || wrongAnswers.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-5 text-center">
        <Trophy className="w-10 h-10 text-green-500 mx-auto mb-2" />
        <p className="font-bold text-green-700 text-lg">Perfect Score!</p>
        <p className="text-green-600 text-sm">You answered all questions correctly. Excellent work!</p>
      </div>
    );
  }
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-5">
      <h3 className="font-bold text-gray-900 text-lg mb-1 flex items-center gap-2">
        <XCircle className="w-5 h-5 text-red-500" /> Mistake Analysis
        <span className="badge bg-red-100 text-red-700 text-xs ml-1">{wrongAnswers.length} wrong</span>
      </h3>
      <p className="text-gray-400 text-sm mb-5">Review each mistake with the correct answer and explanation</p>
      <div className="space-y-3">
        {wrongAnswers.map((w, i) => (
          <div key={i} className="border-2 border-red-100 rounded-xl overflow-hidden">
            <button
              onClick={() => setExpanded(p => ({ ...p, [i]: !p[i] }))}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-red-50 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-7 h-7 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <XCircle className="w-4 h-4 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-gray-900 text-sm truncate">Q{w.questionIndex + 1}: {w.question}</p>
                  <span className="badge bg-red-100 text-red-600 text-xs mt-0.5">{w.skill}</span>
                </div>
              </div>
              {expanded[i] ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />}
            </button>
            {expanded[i] && (
              <div className="px-4 pb-4 bg-red-50 space-y-3">
                <div className="flex items-start gap-2 bg-red-100 rounded-lg p-3">
                  <XCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-red-600 mb-0.5">Your Answer</p>
                    <p className="text-sm text-red-700">{w.userAnswer}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 bg-green-100 rounded-lg p-3">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-green-700 mb-0.5">Correct Answer</p>
                    <p className="text-sm text-green-800 font-semibold">{w.correctAnswer}</p>
                  </div>
                </div>
                {w.explanation && (
                  <div className="flex items-start gap-2 bg-blue-50 rounded-lg p-3">
                    <Lightbulb className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-blue-600 mb-0.5">Explanation</p>
                      <p className="text-sm text-blue-700">{w.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Personalized Roadmap ─────────────────────────────────────────────────────
const RoadmapSection = ({ roadmap, category }) => {
  const [activeStep, setActiveStep] = useState(null);
  const levelColors = {
    Beginner:     { bg: 'from-blue-500 to-blue-600',    badge: 'bg-blue-100 text-blue-700',    dot: 'bg-blue-500' },
    Intermediate: { bg: 'from-purple-500 to-purple-600', badge: 'bg-purple-100 text-purple-700', dot: 'bg-purple-500' },
    Advanced:     { bg: 'from-green-500 to-green-600',   badge: 'bg-green-100 text-green-700',   dot: 'bg-green-500' },
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-5">
      <h3 className="font-bold text-gray-900 text-lg mb-1 flex items-center gap-2">
        <Map className="w-5 h-5 text-purple-600" /> Your Personalized Roadmap
      </h3>
      <p className="text-gray-400 text-sm mb-6">Step-by-step path tailored to your {category} career goals</p>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-purple-200 to-green-200" />

        <div className="space-y-4">
          {roadmap.map((step, i) => {
            const lc = levelColors[step.level] || levelColors.Beginner;
            const isOpen = activeStep === i;
            const isPriority = step.hasWeakSkills;

            return (
              <div key={i} className={`relative pl-14 ${isPriority ? 'opacity-100' : 'opacity-80'}`}>
                {/* Step dot */}
                <div className={`absolute left-0 w-10 h-10 bg-gradient-to-br ${lc.bg} rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md z-10`}>
                  {step.step}
                </div>

                <div
                  className={`rounded-2xl border-2 transition-all cursor-pointer ${isPriority ? 'border-orange-200 bg-orange-50' : 'border-gray-100 bg-white'} hover:shadow-md`}
                  onClick={() => setActiveStep(isOpen ? null : i)}
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className={`badge text-xs ${lc.badge}`}>{step.level}</span>
                          {isPriority && (
                            <span className="badge bg-orange-100 text-orange-700 text-xs flex items-center gap-1">
                              <AlertTriangle className="w-3 h-3" /> Focus Here
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-gray-900">{step.title}</h4>
                        <p className="text-gray-500 text-sm mt-0.5">{step.description}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className="text-xs text-gray-400 hidden sm:block">{step.duration}</span>
                        {isOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                      </div>
                    </div>

                    {/* Skills chips */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {step.skills.map(s => (
                        <span key={s} className={`badge text-xs ${step.prioritySkills?.includes(s) ? 'bg-orange-100 text-orange-700 border border-orange-200' : 'bg-gray-100 text-gray-600'}`}>
                          {step.prioritySkills?.includes(s) && '⚠ '}{s}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expanded actions */}
                  {isOpen && (
                    <div className="px-4 pb-4 border-t border-gray-100 pt-3">
                      <p className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1">
                        <ArrowRight className="w-3 h-3" /> Action Items:
                      </p>
                      <div className="space-y-1.5">
                        {step.actions?.map((action, j) => (
                          <div key={j} className="flex items-center gap-2 text-sm text-gray-700">
                            <div className={`w-1.5 h-1.5 rounded-full ${lc.dot} flex-shrink-0`} />
                            {action}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ─── What to Learn Next ───────────────────────────────────────────────────────
const WhatToLearnNext = ({ whatToLearnNext }) => {
  if (!whatToLearnNext || whatToLearnNext.length === 0) return null;
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-5">
      <h3 className="font-bold text-gray-900 text-lg mb-1 flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-green-600" /> What to Learn Next
      </h3>
      <p className="text-gray-400 text-sm mb-5">Targeted resources for each skill you need to improve</p>
      <div className="space-y-5">
        {whatToLearnNext.map(({ skill, topics, tools, platforms }) => (
          <div key={skill} className="border border-gray-100 rounded-xl p-4 hover:border-blue-200 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4 text-white" />
              </div>
              <h4 className="font-bold text-gray-900">{skill}</h4>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="bg-blue-50 rounded-xl p-3">
                <p className="text-xs font-bold text-blue-700 mb-2 flex items-center gap-1">
                  <BookOpen className="w-3 h-3" /> Topics to Study
                </p>
                <ul className="space-y-1">
                  {topics.slice(0, 4).map((t, i) => (
                    <li key={i} className="text-xs text-blue-600 flex items-start gap-1">
                      <span className="mt-0.5 flex-shrink-0">•</span>{t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-purple-50 rounded-xl p-3">
                <p className="text-xs font-bold text-purple-700 mb-2 flex items-center gap-1">
                  <Zap className="w-3 h-3" /> Tools to Use
                </p>
                <ul className="space-y-1">
                  {tools.slice(0, 3).map((t, i) => (
                    <li key={i} className="text-xs text-purple-600 flex items-start gap-1">
                      <span className="mt-0.5 flex-shrink-0">•</span>{t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-green-50 rounded-xl p-3">
                <p className="text-xs font-bold text-green-700 mb-2 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> Practice Platforms
                </p>
                <ul className="space-y-1">
                  {platforms.slice(0, 3).map((p, i) => (
                    <li key={i} className="text-xs text-green-600 flex items-start gap-1">
                      <span className="mt-0.5 flex-shrink-0">•</span>{p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Improvement Suggestions ──────────────────────────────────────────────────
const SuggestionsSection = ({ suggestions }) => {
  const typeStyles = {
    warning:   { bg: 'bg-red-50 border-red-100',    icon: 'text-red-500',    title: 'text-red-700' },
    action:    { bg: 'bg-blue-50 border-blue-100',   icon: 'text-blue-500',   title: 'text-blue-700' },
    mindset:   { bg: 'bg-purple-50 border-purple-100', icon: 'text-purple-500', title: 'text-purple-700' },
    progress:  { bg: 'bg-yellow-50 border-yellow-100', icon: 'text-yellow-600', title: 'text-yellow-700' },
    challenge: { bg: 'bg-orange-50 border-orange-100', icon: 'text-orange-500', title: 'text-orange-700' },
    excellent: { bg: 'bg-green-50 border-green-100',  icon: 'text-green-500',  title: 'text-green-700' },
    network:   { bg: 'bg-teal-50 border-teal-100',   icon: 'text-teal-500',   title: 'text-teal-700' },
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-5">
      <h3 className="font-bold text-gray-900 text-lg mb-1 flex items-center gap-2">
        <Lightbulb className="w-5 h-5 text-yellow-500" /> Improvement Suggestions
      </h3>
      <p className="text-gray-400 text-sm mb-5">Personalized guidance based on your performance</p>
      <div className="space-y-3">
        {suggestions.map((s, i) => {
          const style = typeStyles[s.type] || typeStyles.action;
          return (
            <div key={i} className={`border rounded-xl p-4 ${style.bg}`}>
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">{s.icon}</span>
                <div>
                  <p className={`font-bold text-sm mb-1 ${style.title}`}>{s.title}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{s.message}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── Full Results Screen ──────────────────────────────────────────────────────
const ResultsScreen = ({ result, category, onRetry, onChangeCategory }) => {
  const [activeSection, setActiveSection] = useState('score');
  const sections = [
    { id: 'score',       label: 'Score',     icon: Award },
    { id: 'mistakes',    label: 'Mistakes',  icon: XCircle },
    { id: 'skills',      label: 'Skills',    icon: BarChart2 },
    { id: 'roadmap',     label: 'Roadmap',   icon: Map },
    { id: 'learn',       label: 'Learn',     icon: BookOpen },
    { id: 'suggestions', label: 'Tips',      icon: Lightbulb },
  ];

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      {/* Section Tabs */}
      <div className="flex gap-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-1.5 mb-6 overflow-x-auto">
        {sections.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActiveSection(id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex-1 justify-center ${
              activeSection === id ? 'bg-blue-600 text-white shadow-sm' : 'text-gray-500 hover:bg-gray-50'
            }`}>
            <Icon className="w-3.5 h-3.5" />{label}
          </button>
        ))}
      </div>

      {/* Sections */}
      {activeSection === 'score' && (
        <>
          <ScoreSummary {...result} />
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-5 text-sm text-blue-700">
            <p className="font-semibold mb-1">📋 Your Full Report is Ready!</p>
            <p>Navigate through the tabs above to see: Mistake Analysis → Skill Gap → Personalized Roadmap → Learning Resources → Tips</p>
          </div>
        </>
      )}
      {activeSection === 'mistakes' && <MistakeAnalysis wrongAnswers={result.wrongAnswers} />}
      {activeSection === 'skills' && (
        <SkillGapSection
          skillBreakdown={result.skillBreakdown}
          weakSkills={result.weakSkills}
          strongSkills={result.strongSkills}
        />
      )}
      {activeSection === 'roadmap' && <RoadmapSection roadmap={result.roadmap} category={category} />}
      {activeSection === 'learn' && <WhatToLearnNext whatToLearnNext={result.whatToLearnNext} />}
      {activeSection === 'suggestions' && <SuggestionsSection suggestions={result.suggestions} />}

      {/* Action Buttons */}
      <div className="flex gap-3 mt-4">
        <button onClick={onRetry} className="btn-primary flex-1 flex items-center justify-center gap-2">
          <RotateCcw className="w-4 h-4" /> Retry Test
        </button>
        <button onClick={onChangeCategory} className="btn-secondary flex-1 flex items-center justify-center gap-2">
          <Target className="w-4 h-4" /> Change Category
        </button>
      </div>
    </div>
  );
};

// ─── Main TestPage ────────────────────────────────────────────────────────────
const TestPage = () => {
  const [screen, setScreen] = useState('categories');
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [questions, setQuestions] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('/api/test/categories')
      .then(r => setCategories(r.data.categories))
      .catch(() => setError('Failed to load categories. Make sure the backend is running.'));
  }, []);

  const handleSelectCategory = async (cat) => {
    setLoading(true); setError('');
    try {
      const res = await axios.get(`/api/test/${cat}`);
      setQuestions(res.data.questions);
      setSelectedCategory(cat);
      setScreen('quiz');
    } catch { setError('Failed to load questions. Please try again.'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (answers) => {
    setLoading(true);
    try {
      const res = await axios.post('/api/test/submit', { category: selectedCategory, answers });
      setResult(res.data);
      setScreen('results');
    } catch { setError('Failed to submit test. Please try again.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-blue-50 to-purple-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
          </div>
        )}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader className="w-10 h-10 text-blue-600 animate-spin mx-auto mb-3" />
              <p className="text-gray-500">{screen === 'quiz' ? 'Analyzing your results...' : 'Loading...'}</p>
            </div>
          </div>
        )}
        {!loading && screen === 'categories' && <CategorySelect categories={categories} onSelect={handleSelectCategory} />}
        {!loading && screen === 'quiz' && questions.length > 0 && (
          <QuizScreen category={selectedCategory} questions={questions} onSubmit={handleSubmit} />
        )}
        {!loading && screen === 'results' && result && (
          <ResultsScreen
            result={result}
            category={selectedCategory}
            onRetry={() => handleSelectCategory(selectedCategory)}
            onChangeCategory={() => { setScreen('categories'); setResult(null); }}
          />
        )}
      </div>
    </div>
  );
};

export default TestPage;
