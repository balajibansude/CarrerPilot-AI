import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assessmentAPI } from '../utils/api';
import { CheckCircle, ChevronRight, ChevronLeft, User, BookOpen, Code, Heart, Brain, Loader } from 'lucide-react';

const TECHNICAL_SKILLS = ['Python', 'JavaScript', 'Java', 'C++', 'SQL', 'Machine Learning', 'Data Analysis', 'React', 'Node.js', 'AWS', 'Docker', 'Git', 'Linux', 'Figma', 'Excel', 'Tableau', 'R', 'TensorFlow', 'Cybersecurity', 'Networking'];
const NON_TECHNICAL_SKILLS = ['Communication', 'Leadership', 'Problem Solving', 'Teamwork', 'Creativity', 'Critical Thinking', 'Time Management', 'Adaptability', 'Public Speaking', 'Writing', 'Research', 'Empathy'];
const INTERESTS = ['Technology', 'Mathematics', 'Science', 'Business', 'Design', 'Healthcare', 'Finance', 'Education', 'Environment', 'Gaming', 'Marketing', 'Writing', 'Music', 'Sports', 'Psychology', 'Engineering', 'Research', 'Social Media'];

const steps = [
  { id: 1, title: 'Personal Info', icon: User, desc: 'Tell us about yourself' },
  { id: 2, title: 'Academic Scores', icon: BookOpen, desc: 'Your academic background' },
  { id: 3, title: 'Skills', icon: Code, desc: 'What you know' },
  { id: 4, title: 'Interests', icon: Heart, desc: 'What you love' },
  { id: 5, title: 'Personality', icon: Brain, desc: 'How you work' },
];

const MultiSelect = ({ options, selected, onChange, label }) => (
  <div>
    <label className="label">{label}</label>
    <div className="flex flex-wrap gap-2">
      {options.map(opt => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(selected.includes(opt) ? selected.filter(s => s !== opt) : [...selected, opt])}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all duration-150 ${
            selected.includes(opt)
              ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
              : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600'
          }`}
        >
          {selected.includes(opt) && <span className="mr-1">✓</span>}
          {opt}
        </button>
      ))}
    </div>
    {selected.length > 0 && (
      <p className="text-xs text-blue-600 mt-2">{selected.length} selected</p>
    )}
  </div>
);

const AssessmentPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '', age: '', educationLevel: '',
    academicScores: { tenthMarks: '', twelfthMarks: '', graduationCGPA: '' },
    technicalSkills: [], nonTechnicalSkills: [],
    interests: [],
    personalityTraits: { introvertExtrovert: '', workStyle: '', problemSolving: '' }
  });

  const updateField = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));
  const updateNested = (parent, field, value) => setFormData(prev => ({
    ...prev,
    [parent]: { ...prev[parent], [field]: value }
  }));

  const validateStep = () => {
    if (currentStep === 1) {
      if (!formData.name.trim()) return 'Please enter your name';
      if (!formData.age || formData.age < 10 || formData.age > 60) return 'Please enter a valid age (10-60)';
      if (!formData.educationLevel) return 'Please select your education level';
    }
    if (currentStep === 3 && formData.technicalSkills.length === 0 && formData.nonTechnicalSkills.length === 0) {
      return 'Please select at least one skill';
    }
    if (currentStep === 4 && formData.interests.length === 0) {
      return 'Please select at least one interest';
    }
    return null;
  };

  const handleNext = () => {
    const err = validateStep();
    if (err) { setError(err); return; }
    setError('');
    setCurrentStep(prev => prev + 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const payload = {
        ...formData,
        age: parseInt(formData.age),
        academicScores: {
          tenthMarks: formData.academicScores.tenthMarks ? parseFloat(formData.academicScores.tenthMarks) : undefined,
          twelfthMarks: formData.academicScores.twelfthMarks ? parseFloat(formData.academicScores.twelfthMarks) : undefined,
          graduationCGPA: formData.academicScores.graduationCGPA ? parseFloat(formData.academicScores.graduationCGPA) : undefined,
        }
      };
      const res = await assessmentAPI.submit(payload);
      // Store results in localStorage for dashboard
      localStorage.setItem('assessmentResults', JSON.stringify(res.data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Assessment submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const progress = ((currentStep - 1) / (steps.length - 1)) * 100;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Assessment</h1>
          <p className="text-gray-500">Answer a few questions to get your personalized career recommendations</p>
        </div>

        {/* Step Indicators */}
        <div className="flex items-center justify-between mb-8 relative">
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 z-0">
            <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${progress}%` }}></div>
          </div>
          {steps.map(({ id, title, icon: Icon }) => (
            <div key={id} className="relative z-10 flex flex-col items-center gap-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                id < currentStep ? 'bg-blue-600 border-blue-600 text-white' :
                id === currentStep ? 'bg-white border-blue-600 text-blue-600 shadow-md' :
                'bg-white border-gray-200 text-gray-400'
              }`}>
                {id < currentStep ? <CheckCircle className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${id === currentStep ? 'text-blue-600' : 'text-gray-400'}`}>
                {title}
              </span>
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 animate-slide-up">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">{steps[currentStep - 1].title}</h2>
            <p className="text-gray-500 text-sm">{steps[currentStep - 1].desc}</p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 text-red-700 rounded-xl p-3 mb-5 text-sm flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}

          {/* Step 1: Personal Info */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <div>
                <label className="label">Full Name *</label>
                <input type="text" value={formData.name} onChange={e => updateField('name', e.target.value)}
                  className="input-field" placeholder="Enter your full name" />
              </div>
              <div>
                <label className="label">Age *</label>
                <input type="number" value={formData.age} onChange={e => updateField('age', e.target.value)}
                  className="input-field" placeholder="Your age" min="10" max="60" />
              </div>
              <div>
                <label className="label">Education Level *</label>
                <select value={formData.educationLevel} onChange={e => updateField('educationLevel', e.target.value)}
                  className="input-field">
                  <option value="">Select education level</option>
                  <option value="10th">10th Grade</option>
                  <option value="12th">12th Grade</option>
                  <option value="Undergraduate">Undergraduate (Pursuing)</option>
                  <option value="Graduate">Graduate (Completed)</option>
                  <option value="Postgraduate">Postgraduate</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Academic Scores */}
          {currentStep === 2 && (
            <div className="space-y-5">
              <p className="text-sm text-gray-500 bg-blue-50 rounded-xl p-3">
                💡 Academic scores help us match you with careers that align with your academic background. All fields are optional.
              </p>
              <div>
                <label className="label">10th Grade Marks (%)</label>
                <input type="number" value={formData.academicScores.tenthMarks}
                  onChange={e => updateNested('academicScores', 'tenthMarks', e.target.value)}
                  className="input-field" placeholder="e.g., 85" min="0" max="100" />
              </div>
              <div>
                <label className="label">12th Grade Marks (%)</label>
                <input type="number" value={formData.academicScores.twelfthMarks}
                  onChange={e => updateNested('academicScores', 'twelfthMarks', e.target.value)}
                  className="input-field" placeholder="e.g., 78" min="0" max="100" />
              </div>
              <div>
                <label className="label">Graduation CGPA (if applicable)</label>
                <input type="number" value={formData.academicScores.graduationCGPA}
                  onChange={e => updateNested('academicScores', 'graduationCGPA', e.target.value)}
                  className="input-field" placeholder="e.g., 8.5" min="0" max="10" step="0.1" />
              </div>
            </div>
          )}

          {/* Step 3: Skills */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <MultiSelect
                label="Technical Skills (select all that apply)"
                options={TECHNICAL_SKILLS}
                selected={formData.technicalSkills}
                onChange={val => updateField('technicalSkills', val)}
              />
              <MultiSelect
                label="Non-Technical Skills"
                options={NON_TECHNICAL_SKILLS}
                selected={formData.nonTechnicalSkills}
                onChange={val => updateField('nonTechnicalSkills', val)}
              />
            </div>
          )}

          {/* Step 4: Interests */}
          {currentStep === 4 && (
            <MultiSelect
              label="Your Interests (select all that apply)"
              options={INTERESTS}
              selected={formData.interests}
              onChange={val => updateField('interests', val)}
            />
          )}

          {/* Step 5: Personality */}
          {currentStep === 5 && (
            <div className="space-y-5">
              <div>
                <label className="label">Social Style</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Introvert', 'Extrovert', 'Ambivert'].map(opt => (
                    <button key={opt} type="button"
                      onClick={() => updateNested('personalityTraits', 'introvertExtrovert', opt)}
                      className={`py-3 px-4 rounded-xl border-2 text-sm font-medium transition-all ${
                        formData.personalityTraits.introvertExtrovert === opt
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-gray-200 text-gray-600 hover:border-blue-200'
                      }`}>
                      {opt === 'Introvert' ? '🤫' : opt === 'Extrovert' ? '🗣️' : '⚖️'} {opt}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Work Style</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { val: 'Analytical', emoji: '🔬' },
                    { val: 'Creative', emoji: '🎨' },
                    { val: 'Leadership', emoji: '👑' },
                    { val: 'Supportive', emoji: '🤝' }
                  ].map(({ val, emoji }) => (
                    <button key={val} type="button"
                      onClick={() => updateNested('personalityTraits', 'workStyle', val)}
                      className={`py-3 px-4 rounded-xl border-2 text-sm font-medium transition-all ${
                        formData.personalityTraits.workStyle === val
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-gray-200 text-gray-600 hover:border-blue-200'
                      }`}>
                      {emoji} {val}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="label">Problem Solving Approach</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { val: 'Logical', emoji: '🧮' },
                    { val: 'Intuitive', emoji: '💡' },
                    { val: 'Collaborative', emoji: '👥' },
                    { val: 'Independent', emoji: '🦅' }
                  ].map(({ val, emoji }) => (
                    <button key={val} type="button"
                      onClick={() => updateNested('personalityTraits', 'problemSolving', val)}
                      className={`py-3 px-4 rounded-xl border-2 text-sm font-medium transition-all ${
                        formData.personalityTraits.problemSolving === val
                          ? 'border-blue-600 bg-blue-50 text-blue-700'
                          : 'border-gray-200 text-gray-600 hover:border-blue-200'
                      }`}>
                      {emoji} {val}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={() => { setError(''); setCurrentStep(prev => prev - 1); }}
              disabled={currentStep === 1}
              className="btn-secondary flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            {currentStep < steps.length ? (
              <button onClick={handleNext} className="btn-primary flex items-center gap-2">
                Next <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="btn-primary flex items-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <><Loader className="w-4 h-4 animate-spin" /> Analyzing...</>
                ) : (
                  <><CheckCircle className="w-4 h-4" /> Get My Results</>
                )}
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-4">
          Step {currentStep} of {steps.length} • Your data is processed securely
        </p>
      </div>
    </div>
  );
};

export default AssessmentPage;
