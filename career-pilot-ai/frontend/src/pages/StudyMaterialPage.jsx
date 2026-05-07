import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  BookOpen, Youtube, Globe, GraduationCap, Search, Filter,
  ExternalLink, Play, Star, Loader, AlertCircle, ChevronDown, Bookmark, CheckCircle
} from 'lucide-react';

const CATEGORY_META = {
  Engineering:   { icon: '⚙️', color: 'from-blue-500 to-blue-600',   bg: 'bg-blue-50',   text: 'text-blue-700' },
  Medical:       { icon: '🏥', color: 'from-red-500 to-red-600',     bg: 'bg-red-50',    text: 'text-red-700' },
  Business:      { icon: '💼', color: 'from-green-500 to-green-600', bg: 'bg-green-50',  text: 'text-green-700' },
  Cybersecurity: { icon: '🔐', color: 'from-purple-500 to-purple-600', bg: 'bg-purple-50', text: 'text-purple-700' },
  Arts:          { icon: '🎨', color: 'from-pink-500 to-pink-600',   bg: 'bg-pink-50',   text: 'text-pink-700' },
  'Data Science':{ icon: '📊', color: 'from-indigo-500 to-indigo-600', bg: 'bg-indigo-50', text: 'text-indigo-700' },
  Design:        { icon: '🎯', color: 'from-orange-500 to-orange-600', bg: 'bg-orange-50', text: 'text-orange-700' },
};

const LEVEL_COLORS = {
  Beginner:     'bg-green-100 text-green-700',
  Intermediate: 'bg-yellow-100 text-yellow-700',
  Advanced:     'bg-red-100 text-red-700',
};

// Extract YouTube video ID from URL
const getYouTubeId = (url) => {
  const match = url.match(/(?:v=|youtu\.be\/)([^&?/]+)/);
  return match ? match[1] : null;
};

// ── Video Card ────────────────────────────────────────────────────────────────
const VideoCard = ({ video, saved, onSave }) => {
  const [thumbError, setThumbError] = useState(false);
  const ytId = getYouTubeId(video.url);
  const thumb = ytId && !thumbError
    ? `https://img.youtube.com/vi/${ytId}/mqdefault.jpg`
    : null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all group">
      {/* Thumbnail */}
      <div className="relative bg-gray-900 h-40 overflow-hidden">
        {thumb ? (
          <img
            src={thumb}
            alt={video.title}
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
            onError={() => setThumbError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-red-600 to-red-800">
            <Youtube className="w-12 h-12 text-white opacity-60" />
          </div>
        )}
        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
          <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg">
            <Play className="w-5 h-5 text-white ml-0.5" />
          </div>
        </div>
        {/* Duration badge */}
        {video.duration && (
          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-0.5 rounded-md font-mono">
            {video.duration}
          </div>
        )}
        {/* Level badge */}
        <div className={`absolute top-2 left-2 text-xs font-semibold px-2 py-0.5 rounded-full ${LEVEL_COLORS[video.level] || LEVEL_COLORS.Beginner}`}>
          {video.level}
        </div>
      </div>

      <div className="p-4">
        <h4 className="font-semibold text-gray-900 text-sm leading-snug mb-3 line-clamp-2">{video.title}</h4>
        <div className="flex items-center justify-between">
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-red-600 hover:text-red-700 text-xs font-semibold"
          >
            <Youtube className="w-3.5 h-3.5" /> Watch on YouTube
          </a>
          <button
            onClick={() => onSave(video.title)}
            className={`p-1.5 rounded-lg transition-colors ${saved ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'}`}
            title={saved ? 'Saved' : 'Save resource'}
          >
            <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Website Card ──────────────────────────────────────────────────────────────
const WebsiteCard = ({ site, saved, onSave }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all group">
    <div className="flex items-start justify-between gap-3 mb-3">
      <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
        <Globe className="w-5 h-5 text-blue-600" />
      </div>
      <button
        onClick={() => onSave(site.title)}
        className={`p-1.5 rounded-lg transition-colors flex-shrink-0 ${saved ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'}`}
      >
        <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
      </button>
    </div>
    <h4 className="font-bold text-gray-900 mb-1">{site.title}</h4>
    <p className="text-gray-500 text-sm mb-3 leading-relaxed">{site.description}</p>
    <div className="flex items-center justify-between">
      <span className="badge bg-gray-100 text-gray-600 text-xs">{site.category}</span>
      <a
        href={site.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-xs font-semibold"
      >
        Visit <ExternalLink className="w-3 h-3" />
      </a>
    </div>
  </div>
);

// ── Course Card ───────────────────────────────────────────────────────────────
const CourseCard = ({ course, saved, onSave }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all group">
    <div className="flex items-start justify-between gap-3 mb-3">
      <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-purple-100 transition-colors">
        <GraduationCap className="w-5 h-5 text-purple-600" />
      </div>
      <div className="flex items-center gap-2">
        {course.isFree && (
          <span className="badge bg-green-100 text-green-700 text-xs">FREE</span>
        )}
        <button
          onClick={() => onSave(course.title)}
          className={`p-1.5 rounded-lg transition-colors ${saved ? 'text-blue-600 bg-blue-50' : 'text-gray-400 hover:text-blue-600 hover:bg-blue-50'}`}
        >
          <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
    <h4 className="font-bold text-gray-900 mb-1">{course.title}</h4>
    {course.platform && (
      <p className="text-gray-400 text-xs mb-2 flex items-center gap-1">
        <Star className="w-3 h-3" /> {course.platform}
      </p>
    )}
    <div className="flex items-center justify-between mt-3">
      <span className={`badge text-xs ${LEVEL_COLORS[course.level] || LEVEL_COLORS.Beginner}`}>
        {course.level}
      </span>
      {course.url ? (
        <a
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-purple-600 hover:text-purple-700 text-xs font-semibold"
        >
          Enroll <ExternalLink className="w-3 h-3" />
        </a>
      ) : (
        <span className="text-gray-400 text-xs">Search online</span>
      )}
    </div>
  </div>
);

// ── Main StudyMaterialPage ────────────────────────────────────────────────────
const StudyMaterialPage = () => {
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState('');
  const [materials, setMaterials] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('All');
  const [activeTab, setActiveTab] = useState('videos');
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('savedResources') || '[]'); } catch { return []; }
  });
  const [saveMsg, setSaveMsg] = useState('');

  useEffect(() => {
    axios.get('/api/materials/categories')
      .then(r => setCategories(r.data.categories))
      .catch(() => setError('Failed to load categories.'));
  }, []);

  const fetchMaterials = async (career, lvl = levelFilter, q = search) => {
    if (!career) return;
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (lvl && lvl !== 'All') params.append('level', lvl);
      if (q) params.append('search', q);
      const res = await axios.get(`/api/materials/${encodeURIComponent(career)}?${params}`);
      setMaterials(res.data);
      setActiveTab('videos');
    } catch {
      setError('Failed to load materials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCareerChange = (career) => {
    setSelected(career);
    setSearch('');
    setLevelFilter('All');
    fetchMaterials(career, 'All', '');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMaterials(selected, levelFilter, search);
  };

  const handleLevelChange = (lvl) => {
    setLevelFilter(lvl);
    fetchMaterials(selected, lvl, search);
  };

  const handleSave = (title) => {
    const updated = saved.includes(title)
      ? saved.filter(s => s !== title)
      : [...saved, title];
    setSaved(updated);
    localStorage.setItem('savedResources', JSON.stringify(updated));
    setSaveMsg(saved.includes(title) ? 'Removed from saved' : 'Saved!');
    setTimeout(() => setSaveMsg(''), 2000);
  };

  const meta = CATEGORY_META[selected] || {};
  const tabs = [
    { id: 'videos', label: 'Videos', icon: Youtube, count: materials?.videos?.length },
    { id: 'websites', label: 'Websites', icon: Globe, count: materials?.websites?.length },
    { id: 'courses', label: 'Courses', icon: GraduationCap, count: materials?.courses?.length },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <BookOpen className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Study Materials</h1>
          <p className="text-gray-500">Curated videos, websites, and courses for every career path</p>
        </div>

        {/* Save notification */}
        {saveMsg && (
          <div className="fixed top-20 right-4 z-50 bg-gray-900 text-white px-4 py-2 rounded-xl text-sm flex items-center gap-2 shadow-lg animate-slide-up">
            <CheckCircle className="w-4 h-4 text-green-400" /> {saveMsg}
          </div>
        )}

        {/* Controls Row */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            {/* Career Dropdown */}
            <div className="flex-1 min-w-48">
              <label className="label">Select Career Domain</label>
              <div className="relative">
                <select
                  value={selected}
                  onChange={e => handleCareerChange(e.target.value)}
                  className="input-field appearance-none pr-10"
                >
                  <option value="">-- Choose a career --</option>
                  {categories.map(c => (
                    <option key={c.name} value={c.name}>{c.icon} {c.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Level Filter */}
            <div className="min-w-36">
              <label className="label">Difficulty Level</label>
              <div className="flex gap-1.5">
                {['All', 'Beginner', 'Intermediate', 'Advanced'].map(lvl => (
                  <button
                    key={lvl}
                    onClick={() => handleLevelChange(lvl)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                      levelFilter === lvl
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Search */}
            <form onSubmit={handleSearch} className="flex-1 min-w-48">
              <label className="label">Search Resources</label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search videos, courses..."
                    className="input-field pl-9"
                    disabled={!selected}
                  />
                </div>
                <button type="submit" disabled={!selected} className="btn-primary px-4 disabled:opacity-50">
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 text-sm">
            <AlertCircle className="w-4 h-4" /> {error}
          </div>
        )}

        {/* No selection state */}
        {!selected && !loading && (
          <div className="text-center py-20">
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-4 max-w-3xl mx-auto mb-8">
              {categories.map(c => (
                <button
                  key={c.name}
                  onClick={() => handleCareerChange(c.name)}
                  className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl border border-gray-100 hover:border-blue-300 hover:shadow-md transition-all group"
                >
                  <span className="text-3xl group-hover:scale-110 transition-transform">{c.icon}</span>
                  <span className="text-xs font-semibold text-gray-600 text-center leading-tight">{c.name}</span>
                </button>
              ))}
            </div>
            <p className="text-gray-400 text-sm">Select a career domain above to explore resources</p>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <Loader className="w-10 h-10 text-blue-600 animate-spin mx-auto mb-3" />
              <p className="text-gray-500">Loading resources...</p>
            </div>
          </div>
        )}

        {/* Materials Content */}
        {!loading && materials && selected && (
          <div className="animate-fade-in">
            {/* Career Header */}
            <div className={`bg-gradient-to-r ${meta.color || 'from-blue-500 to-blue-600'} rounded-2xl p-6 text-white mb-6 shadow-lg`}>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-4xl">{meta.icon || '📚'}</span>
                  <div>
                    <h2 className="text-2xl font-bold">{selected} Resources</h2>
                    <p className="text-white/70 text-sm">
                      {materials.stats.totalVideos} videos · {materials.stats.totalWebsites} websites · {materials.stats.totalCourses} courses
                    </p>
                  </div>
                </div>
                {saved.length > 0 && (
                  <div className="bg-white/20 px-4 py-2 rounded-xl text-sm font-semibold">
                    <Bookmark className="w-4 h-4 inline mr-1" fill="white" />
                    {saved.length} saved
                  </div>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 bg-white rounded-xl border border-gray-100 p-1.5 shadow-sm w-fit">
              {tabs.map(({ id, label, icon: Icon, count }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    activeTab === id
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                  {count !== undefined && (
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === id ? 'bg-white/20' : 'bg-gray-100'}`}>
                      {count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Videos Tab */}
            {activeTab === 'videos' && (
              <div>
                {materials.videos.length === 0 ? (
                  <EmptyState message="No videos found for the selected filters." />
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {materials.videos.map((v, i) => (
                      <VideoCard key={i} video={v} saved={saved.includes(v.title)} onSave={handleSave} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Websites Tab */}
            {activeTab === 'websites' && (
              <div>
                {materials.websites.length === 0 ? (
                  <EmptyState message="No websites found for the selected filters." />
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {materials.websites.map((w, i) => (
                      <WebsiteCard key={i} site={w} saved={saved.includes(w.title)} onSave={handleSave} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Courses Tab */}
            {activeTab === 'courses' && (
              <div>
                {materials.courses.length === 0 ? (
                  <EmptyState message="No courses found for the selected filters." />
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {materials.courses.map((c, i) => (
                      <CourseCard key={i} course={c} saved={saved.includes(c.title)} onSave={handleSave} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const EmptyState = ({ message }) => (
  <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
    <Search className="w-10 h-10 text-gray-300 mx-auto mb-3" />
    <p className="text-gray-500">{message}</p>
  </div>
);

export default StudyMaterialPage;
