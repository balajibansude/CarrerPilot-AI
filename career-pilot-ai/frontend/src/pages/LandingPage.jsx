import { Link } from 'react-router-dom';
import { Rocket, Brain, Target, TrendingUp, MessageCircle, Map, Star, ArrowRight, CheckCircle, Users, Award, Zap } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Our intelligent engine analyzes your skills, interests, and personality to find your perfect career match.',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      icon: Target,
      title: 'Personalized Recommendations',
      description: 'Get top 5 career recommendations with match percentages based on a weighted scoring algorithm.',
      color: 'bg-purple-50 text-purple-600'
    },
    {
      icon: Map,
      title: 'Career Roadmaps',
      description: 'Step-by-step learning roadmaps with timelines, resources, and certifications for each career path.',
      color: 'bg-green-50 text-green-600'
    },
    {
      icon: MessageCircle,
      title: 'AI Career Chatbot',
      description: 'Chat with our AI assistant for instant career guidance, skill advice, and industry insights.',
      color: 'bg-orange-50 text-orange-600'
    },
    {
      icon: TrendingUp,
      title: 'Data Visualization',
      description: 'Beautiful charts showing your skill match, career compatibility, and growth potential.',
      color: 'bg-pink-50 text-pink-600'
    },
    {
      icon: Award,
      title: 'Course Suggestions',
      description: 'Curated course recommendations from top platforms to bridge your skill gaps.',
      color: 'bg-yellow-50 text-yellow-600'
    }
  ];

  const stats = [
    { value: '20+', label: 'Career Paths', icon: Target },
    { value: '95%', label: 'Accuracy Rate', icon: Star },
    { value: '500+', label: 'Students Guided', icon: Users },
    { value: '4.9★', label: 'User Rating', icon: Award },
  ];

  const steps = [
    { step: '01', title: 'Create Account', desc: 'Sign up for free and set up your profile in minutes.' },
    { step: '02', title: 'Take Assessment', desc: 'Complete our multi-step career assessment form.' },
    { step: '03', title: 'Get Recommendations', desc: 'Receive AI-powered career recommendations with match scores.' },
    { step: '04', title: 'Follow Your Roadmap', desc: 'Use personalized roadmaps to achieve your career goals.' },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        {/* Decorative circles */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-purple-400/20 rounded-full blur-2xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm font-medium mb-6">
                <Zap className="w-4 h-4 text-yellow-300" />
                AI-Powered Career Guidance
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
                Find Your Perfect
                <span className="block text-yellow-300">Career Path</span>
                with AI
              </h1>
              <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                Career Pilot AI analyzes your unique skills, interests, and personality to recommend the best career paths — with step-by-step roadmaps to get you there.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/assessment" className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold py-3.5 px-8 rounded-xl hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl active:scale-95">
                  Start Free Assessment
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/chatbot" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold py-3.5 px-8 rounded-xl hover:bg-white/20 transition-all">
                  <MessageCircle className="w-5 h-5" />
                  Chat with AI
                </Link>
              </div>
              <div className="flex items-center gap-6 mt-8 text-sm text-blue-200">
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-green-400" /> Free to use</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-green-400" /> No credit card</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-green-400" /> Instant results</span>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center">
                      <Rocket className="w-5 h-5 text-yellow-900" />
                    </div>
                    <div>
                      <p className="font-semibold">Your Top Career Match</p>
                      <p className="text-blue-200 text-sm">Based on your profile</p>
                    </div>
                  </div>
                  {[
                    { career: 'Data Scientist', match: 92, color: 'bg-blue-400' },
                    { career: 'ML Engineer', match: 87, color: 'bg-purple-400' },
                    { career: 'Software Engineer', match: 81, color: 'bg-green-400' },
                    { career: 'Cloud Architect', match: 74, color: 'bg-orange-400' },
                  ].map(({ career, match, color }) => (
                    <div key={career}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{career}</span>
                        <span className="text-blue-200">{match}%</span>
                      </div>
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <div className={`h-full ${color} rounded-full`} style={{ width: `${match}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900">{value}</div>
                <div className="text-sm text-gray-500 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to
              <span className="gradient-text"> Launch Your Career</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Comprehensive tools and AI-powered insights to guide you from confusion to clarity.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, description, color }) => (
              <div key={title} className="card-hover group">
                <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-500 text-lg">Get your personalized career guidance in 4 simple steps</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map(({ step, title, desc }, i) => (
              <div key={step} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-blue-200 to-purple-200"></div>
                )}
                <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-white font-bold text-lg">{step}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready to Find Your Dream Career?</h2>
          <p className="text-blue-100 text-lg mb-8">Join thousands of students who've discovered their perfect career path with Career Pilot AI.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/register" className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold py-3.5 px-8 rounded-xl hover:bg-blue-50 transition-all shadow-lg">
              Create Free Account <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/assessment" className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white font-semibold py-3.5 px-8 rounded-xl hover:bg-white/20 transition-all">
              Try Without Account
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Rocket className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">Career Pilot AI</span>
          </div>
          <p className="text-sm">© 2024 Career Pilot AI. Built with MERN Stack + AI.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
