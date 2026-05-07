import { Camera, Monitor, Smartphone, Layout, MessageCircle, BarChart2, Map, User } from 'lucide-react';

const screenshots = [
  {
    id: 1,
    title: 'Landing Page',
    description: 'Modern hero section with AI-powered career guidance introduction, feature highlights, and call-to-action buttons.',
    icon: Monitor,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
    features: ['Hero section with animated stats', 'Feature cards grid', 'How it works steps', 'CTA section'],
    placeholder: '🏠 Landing Page'
  },
  {
    id: 2,
    title: 'Login / Register',
    description: 'Clean authentication pages with form validation, password strength indicator, and JWT-based secure login.',
    icon: User,
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
    features: ['Email & password login', 'Password strength meter', 'Form validation', 'JWT authentication'],
    placeholder: '🔐 Auth Pages'
  },
  {
    id: 3,
    title: 'Career Assessment Form',
    description: 'Multi-step form collecting personal info, academic scores, skills, interests, and personality traits.',
    icon: Layout,
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
    features: ['5-step progress form', 'Multi-select skill chips', 'Personality trait selection', 'Real-time validation'],
    placeholder: '📋 Assessment Form'
  },
  {
    id: 4,
    title: 'Dashboard',
    description: 'Comprehensive dashboard showing career recommendations with match percentages, charts, and course suggestions.',
    icon: BarChart2,
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50',
    features: ['Top match banner', 'Bar & radar charts', 'Career cards with scores', 'Course recommendations'],
    placeholder: '📊 Dashboard'
  },
  {
    id: 5,
    title: 'Career Roadmap',
    description: 'Detailed step-by-step career roadmap with timeline, resources, tools, and future scope information.',
    icon: Map,
    color: 'from-teal-500 to-teal-600',
    bgColor: 'bg-teal-50',
    features: ['Interactive step timeline', 'Resource links per step', 'Tools & technologies', 'Salary & future scope'],
    placeholder: '🗺️ Career Roadmap'
  },
  {
    id: 6,
    title: 'AI Chatbot',
    description: 'Intelligent career chatbot with suggested questions, conversation history, and OpenAI/rule-based responses.',
    icon: MessageCircle,
    color: 'from-pink-500 to-pink-600',
    bgColor: 'bg-pink-50',
    features: ['Real-time chat interface', 'Suggested questions', 'Markdown formatting', 'OpenAI + fallback'],
    placeholder: '💬 AI Chatbot'
  },
];

const ScreenshotsPage = () => {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 rounded-full px-4 py-2 text-sm font-medium mb-4">
            <Camera className="w-4 h-4" /> Project Screenshots
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Career Pilot AI — <span className="gradient-text">Feature Gallery</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            A visual tour of all major features and pages in the Career Pilot AI application.
          </p>
        </div>

        {/* Tech Stack Banner */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 mb-10 text-white">
          <h2 className="font-bold text-lg mb-4 text-center">🛠️ Tech Stack</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Frontend', tech: 'React.js + Vite', icon: '⚛️', color: 'bg-blue-500/20 border-blue-500/30' },
              { label: 'Styling', tech: 'Tailwind CSS', icon: '🎨', color: 'bg-cyan-500/20 border-cyan-500/30' },
              { label: 'Backend', tech: 'Node.js + Express', icon: '🟢', color: 'bg-green-500/20 border-green-500/30' },
              { label: 'Database', tech: 'MongoDB', icon: '🍃', color: 'bg-emerald-500/20 border-emerald-500/30' },
              { label: 'Auth', tech: 'JWT + bcrypt', icon: '🔐', color: 'bg-yellow-500/20 border-yellow-500/30' },
              { label: 'AI/ML', tech: 'OpenAI API', icon: '🤖', color: 'bg-purple-500/20 border-purple-500/30' },
              { label: 'Charts', tech: 'Recharts', icon: '📊', color: 'bg-pink-500/20 border-pink-500/30' },
              { label: 'Dataset', tech: 'CSV + Algorithm', icon: '📁', color: 'bg-orange-500/20 border-orange-500/30' },
            ].map(({ label, tech, icon, color }) => (
              <div key={label} className={`border rounded-xl p-3 ${color}`}>
                <div className="text-2xl mb-1">{icon}</div>
                <p className="text-xs text-gray-400">{label}</p>
                <p className="font-semibold text-sm">{tech}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Screenshots Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {screenshots.map(({ id, title, description, icon: Icon, color, bgColor, features, placeholder }) => (
            <div key={id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              {/* Screenshot Placeholder */}
              <div className={`${bgColor} h-48 flex items-center justify-center relative overflow-hidden`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-10`}></div>
                <div className="text-center relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="font-bold text-gray-700 text-lg">{placeholder}</p>
                  <p className="text-xs text-gray-400 mt-1">Screenshot Placeholder</p>
                </div>
                {/* Decorative elements */}
                <div className="absolute top-3 right-3 flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400 opacity-60"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400 opacity-60"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400 opacity-60"></div>
                </div>
                <div className="absolute bottom-3 left-3 text-xs text-gray-400 font-mono">
                  Page {id}/{screenshots.length}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-gray-900 text-lg mb-2">{title}</h3>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">{description}</p>
                <div className="space-y-1.5">
                  {features.map(f => (
                    <div key={f} className="flex items-center gap-2 text-xs text-gray-600">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></div>
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* API Endpoints */}
        <div className="bg-gray-900 rounded-2xl p-6 text-white mb-8">
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
            <span>⚙️</span> Backend API Endpoints
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { method: 'POST', path: '/api/auth/register', desc: 'Register new user' },
              { method: 'POST', path: '/api/auth/login', desc: 'Login & get JWT token' },
              { method: 'GET', path: '/api/auth/me', desc: 'Get current user profile' },
              { method: 'POST', path: '/api/assessment', desc: 'Submit career assessment' },
              { method: 'GET', path: '/api/assessment/history', desc: 'Get assessment history' },
              { method: 'GET', path: '/api/recommendations', desc: 'Get career recommendations' },
              { method: 'GET', path: '/api/roadmap', desc: 'Get all career roadmaps' },
              { method: 'GET', path: '/api/roadmap/:career', desc: 'Get specific career roadmap' },
              { method: 'POST', path: '/api/chatbot/message', desc: 'Send chatbot message' },
              { method: 'GET', path: '/api/health', desc: 'Server health check' },
            ].map(({ method, path, desc }) => (
              <div key={path} className="flex items-center gap-3 bg-gray-800 rounded-xl p-3">
                <span className={`badge text-xs font-bold ${
                  method === 'POST' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
                }`}>
                  {method}
                </span>
                <div>
                  <code className="text-xs text-gray-300 font-mono">{path}</code>
                  <p className="text-xs text-gray-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Info */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Career Pilot AI</h2>
          <p className="text-blue-100 mb-4">Full-Stack AI-Powered Career Guidance System</p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <span className="bg-white/10 px-4 py-2 rounded-full">MERN Stack</span>
            <span className="bg-white/10 px-4 py-2 rounded-full">AI Recommendations</span>
            <span className="bg-white/10 px-4 py-2 rounded-full">JWT Auth</span>
            <span className="bg-white/10 px-4 py-2 rounded-full">Data Visualization</span>
            <span className="bg-white/10 px-4 py-2 rounded-full">AI Chatbot</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScreenshotsPage;
