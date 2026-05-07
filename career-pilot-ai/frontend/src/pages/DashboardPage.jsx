import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell
} from 'recharts';
import { Target, TrendingUp, BookOpen, Map, MessageCircle, RefreshCw, Award, Zap, ChevronRight, Star } from 'lucide-react';

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

const MatchBar = ({ percentage, color = 'bg-blue-600' }) => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(percentage), 200);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
      <div
        className={`h-full ${color} rounded-full transition-all duration-1000 ease-out`}
        style={{ width: `${width}%` }}
      ></div>
    </div>
  );
};

const CareerCard = ({ rec, rank, onViewRoadmap }) => {
  const colors = ['from-blue-500 to-blue-600', 'from-purple-500 to-purple-600', 'from-green-500 to-green-600', 'from-orange-500 to-orange-600', 'from-pink-500 to-pink-600'];
  const barColors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-orange-500', 'bg-pink-500'];

  return (
    <div className="card-hover group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 bg-gradient-to-br ${colors[rank]} rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-md`}>
            #{rank + 1}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg">{rec.career}</h3>
            <p className="text-xs text-gray-500 line-clamp-1">{rec.description}</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-gray-900">{rec.matchPercentage}%</span>
          <p className="text-xs text-gray-400">match</p>
        </div>
      </div>

      <MatchBar percentage={rec.matchPercentage} color={barColors[rank]} />

      {/* Breakdown */}
      {rec.breakdown && (
        <div className="grid grid-cols-2 gap-2 mt-4">
          {[
            { label: 'Skills', val: rec.breakdown.skillsMatch },
            { label: 'Interests', val: rec.breakdown.interestsMatch },
            { label: 'Academic', val: rec.breakdown.academicMatch },
            { label: 'Personality', val: rec.breakdown.personalityMatch },
          ].map(({ label, val }) => (
            <div key={label} className="bg-gray-50 rounded-lg p-2">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500">{label}</span>
                <span className="font-semibold text-gray-700">{val}%</span>
              </div>
              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-blue-400 rounded-full" style={{ width: `${val}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Skills to learn */}
      {rec.suggestedSkills?.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-semibold text-gray-500 mb-2">Skills to Learn:</p>
          <div className="flex flex-wrap gap-1.5">
            {rec.suggestedSkills.slice(0, 4).map(skill => (
              <span key={skill} className="badge bg-blue-50 text-blue-700">{skill}</span>
            ))}
          </div>
        </div>
      )}

      {/* Salary & Future */}
      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-400">Avg. Salary</p>
          <p className="text-sm font-bold text-green-600">{rec.averageSalary || 'Varies'}</p>
        </div>
        <button
          onClick={() => onViewRoadmap(rec.career)}
          className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 group-hover:gap-2.5 transition-all"
        >
          View Roadmap <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [results, setResults] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('assessmentResults');
    if (stored) {
      setResults(JSON.parse(stored));
    }
  }, []);

  if (!results) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Target className="w-10 h-10 text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">No Assessment Yet</h2>
          <p className="text-gray-500 mb-6">Complete the career assessment to see your personalized recommendations and dashboard.</p>
          <Link to="/assessment" className="btn-primary inline-flex items-center gap-2">
            Take Assessment <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const { recommendations } = results;
  const topCareer = recommendations?.[0];

  // Chart data
  const barData = recommendations?.map(r => ({
    name: r.career.split(' ').slice(0, 2).join(' '),
    match: r.matchPercentage
  })) || [];

  const radarData = topCareer?.breakdown ? [
    { subject: 'Skills', A: topCareer.breakdown.skillsMatch },
    { subject: 'Interests', A: topCareer.breakdown.interestsMatch },
    { subject: 'Academic', A: topCareer.breakdown.academicMatch },
    { subject: 'Personality', A: topCareer.breakdown.personalityMatch },
  ] : [];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {user?.name?.split(' ')[0] || 'Explorer'}! 👋
              </h1>
              <p className="text-gray-500 mt-1">Here are your personalized career recommendations</p>
            </div>
            <div className="flex gap-3">
              <Link to="/assessment" className="btn-secondary flex items-center gap-2 text-sm">
                <RefreshCw className="w-4 h-4" /> Retake Assessment
              </Link>
              <Link to="/chatbot" className="btn-primary flex items-center gap-2 text-sm">
                <MessageCircle className="w-4 h-4" /> Ask AI
              </Link>
            </div>
          </div>
        </div>

        {/* Top Match Banner */}
        {topCareer && (
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 mb-8 text-white shadow-lg">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Star className="w-7 h-7 text-yellow-300" />
                </div>
                <div>
                  <p className="text-blue-100 text-sm font-medium">🏆 Your #1 Career Match</p>
                  <h2 className="text-2xl font-bold">{topCareer.career}</h2>
                  <p className="text-blue-100 text-sm mt-0.5">{topCareer.description?.substring(0, 80)}...</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-5xl font-bold">{topCareer.matchPercentage}%</div>
                <p className="text-blue-200 text-sm">compatibility</p>
                <button
                  onClick={() => navigate(`/roadmap/${encodeURIComponent(topCareer.career)}`)}
                  className="mt-2 bg-white text-blue-700 font-semibold text-sm px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  View Roadmap →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Bar Chart */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" /> Career Match Comparison
            </h3>
            <p className="text-xs text-gray-400 mb-4">Your compatibility with top career paths</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(val) => [`${val}%`, 'Match']} />
                <Bar dataKey="match" radius={[6, 6, 0, 0]}>
                  {barData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar Chart */}
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-600" /> Top Match Breakdown
            </h3>
            <p className="text-xs text-gray-400 mb-4">Score breakdown for {topCareer?.career}</p>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                <Radar name="Score" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Career Cards */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-600" /> Your Career Recommendations
            </h2>
            <span className="badge bg-blue-50 text-blue-700">{recommendations?.length} matches found</span>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {recommendations?.map((rec, i) => (
              <CareerCard
                key={rec.career}
                rec={rec}
                rank={i}
                onViewRoadmap={(career) => navigate(`/roadmap/${encodeURIComponent(career)}`)}
              />
            ))}
          </div>
        </div>

        {/* Suggested Courses */}
        {topCareer?.suggestedCourses?.length > 0 && (
          <div className="card mb-8">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-green-600" /> Recommended Courses for {topCareer.career}
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {topCareer.suggestedCourses.map((course, i) => (
                <div key={i} className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 rounded-xl p-4">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                    <BookOpen className="w-4 h-4 text-green-600" />
                  </div>
                  <p className="text-sm font-semibold text-gray-800">{course}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-3 gap-4">
          <Link to="/chatbot" className="card-hover flex items-center gap-4 group">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
              <MessageCircle className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">AI Career Chat</p>
              <p className="text-xs text-gray-500">Ask career questions</p>
            </div>
          </Link>
          <Link to={`/roadmap/${encodeURIComponent(topCareer?.career || '')}`} className="card-hover flex items-center gap-4 group">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center group-hover:bg-purple-100 transition-colors">
              <Map className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">View Roadmap</p>
              <p className="text-xs text-gray-500">Step-by-step guide</p>
            </div>
          </Link>
          <Link to="/assessment" className="card-hover flex items-center gap-4 group">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center group-hover:bg-orange-100 transition-colors">
              <RefreshCw className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Retake Assessment</p>
              <p className="text-xs text-gray-500">Update your profile</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
