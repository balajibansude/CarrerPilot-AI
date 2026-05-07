import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { roadmapAPI } from '../utils/api';
import { Map, Clock, BookOpen, Wrench, TrendingUp, DollarSign, GraduationCap, ChevronLeft, CheckCircle, Loader } from 'lucide-react';

const RoadmapPage = () => {
  const { career } = useParams();
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeStep, setActiveStep] = useState(null);

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const res = await roadmapAPI.getByCareer(decodeURIComponent(career));
        setRoadmap(res.data.roadmap);
      } catch (err) {
        setError('Failed to load roadmap. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchRoadmap();
  }, [career]);

  if (loading) return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
      <div className="text-center">
        <Loader className="w-10 h-10 text-blue-600 animate-spin mx-auto mb-3" />
        <p className="text-gray-500">Loading roadmap...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-red-500 mb-4">{error}</p>
        <Link to="/dashboard" className="btn-primary">Back to Dashboard</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <Link to="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 text-sm font-medium">
          <ChevronLeft className="w-4 h-4" /> Back to Dashboard
        </Link>

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Map className="w-7 h-7" />
            </div>
            <div>
              <p className="text-blue-200 text-sm font-medium mb-1">Career Roadmap</p>
              <h1 className="text-3xl font-bold mb-2">{decodeURIComponent(career)}</h1>
              <p className="text-blue-100 text-sm leading-relaxed">{roadmap?.description}</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
            <div className="bg-white/10 rounded-xl p-3">
              <DollarSign className="w-5 h-5 text-green-300 mb-1" />
              <p className="text-xs text-blue-200">Avg. Salary</p>
              <p className="font-bold text-sm">{roadmap?.salary || 'Varies'}</p>
            </div>
            <div className="bg-white/10 rounded-xl p-3">
              <GraduationCap className="w-5 h-5 text-yellow-300 mb-1" />
              <p className="text-xs text-blue-200">Degree</p>
              <p className="font-bold text-sm line-clamp-1">{roadmap?.degree?.split(' ').slice(0, 3).join(' ') || 'Relevant degree'}</p>
            </div>
            <div className="bg-white/10 rounded-xl p-3">
              <TrendingUp className="w-5 h-5 text-pink-300 mb-1" />
              <p className="text-xs text-blue-200">Future Scope</p>
              <p className="font-bold text-sm line-clamp-1">{roadmap?.futureScope?.split(';')[0] || 'High growth'}</p>
            </div>
          </div>
        </div>

        {/* Steps Timeline */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600" /> Learning Roadmap
          </h2>
          <div className="space-y-4">
            {roadmap?.steps?.map((step, i) => (
              <div
                key={step.step}
                className={`relative bg-white rounded-2xl border-2 transition-all duration-200 cursor-pointer ${
                  activeStep === i ? 'border-blue-500 shadow-md' : 'border-gray-100 hover:border-blue-200 shadow-sm'
                }`}
                onClick={() => setActiveStep(activeStep === i ? null : i)}
              >
                <div className="p-5">
                  <div className="flex items-start gap-4">
                    {/* Step number */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                      activeStep === i ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'
                    }`}>
                      {step.step}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-gray-900">{step.title}</h3>
                        <span className="flex items-center gap-1 text-xs text-gray-400 flex-shrink-0">
                          <Clock className="w-3 h-3" /> {step.duration}
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm mt-1">{step.description}</p>

                      {/* Expanded resources */}
                      {activeStep === i && step.resources && (
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <p className="text-xs font-semibold text-gray-500 mb-2 flex items-center gap-1">
                            <BookOpen className="w-3 h-3" /> Recommended Resources:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {step.resources.map((res, j) => (
                              <span key={j} className="badge bg-blue-50 text-blue-700 text-xs">{res}</span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Connector line */}
                {i < roadmap.steps.length - 1 && (
                  <div className="absolute left-[2.25rem] -bottom-4 w-0.5 h-4 bg-gray-200 z-10"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tools & Technologies */}
        {roadmap?.tools && (
          <div className="card mb-6">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-orange-500" /> Tools & Technologies to Master
            </h3>
            <div className="flex flex-wrap gap-2">
              {roadmap.tools.map(tool => (
                <span key={tool} className="badge bg-orange-50 text-orange-700 border border-orange-100 text-sm py-1.5 px-3">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Degree & Future Scope */}
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-purple-500" /> Recommended Degree
            </h3>
            <p className="text-gray-600 text-sm">{roadmap?.degree}</p>
          </div>
          <div className="card">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-500" /> Future Scope
            </h3>
            <p className="text-gray-600 text-sm">{roadmap?.futureScope}</p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 rounded-2xl p-6 text-center">
          <h3 className="font-bold text-gray-900 mb-2">Ready to start your journey?</h3>
          <p className="text-gray-500 text-sm mb-4">Chat with our AI assistant for personalized guidance on this career path.</p>
          <Link to="/chatbot" className="btn-primary inline-flex items-center gap-2">
            Chat with AI Career Advisor
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoadmapPage;
