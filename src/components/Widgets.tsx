import { useState, useEffect } from 'react';
import { Code2, Folder, BookOpen, Clock } from 'lucide-react';
import { useTheme } from '../ThemeContext';

export default function Widgets() {
  const [time, setTime] = useState(new Date());
  const { theme, setTheme, colors } = useTheme();

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      timeZone: 'Africa/Nairobi',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      timeZone: 'Africa/Nairobi',
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const themes = [
    { name: 'emerald', color: 'bg-emerald-500' },
    { name: 'blue', color: 'bg-blue-500' },
    { name: 'purple', color: 'bg-purple-500' },
    { name: 'orange', color: 'bg-orange-500' },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="card animate-fade-in hover-lift">
            <div className="flex items-center gap-3 mb-4">
              <Clock className={`w-5 h-5 ${colors.primary}`} />
              <h3 className="text-lg font-semibold">Local Time</h3>
            </div>
            <div className={`text-3xl font-mono font-bold ${colors.primary} mb-2`}>
              {formatTime(time)}
            </div>
            <div className="text-sm text-gray-500">
              {formatDate(time)}
            </div>
            <div className="text-xs text-gray-600 mt-2">East Africa Time (EAT)</div>
          </div>

          <div className="card animate-fade-in-delay hover-lift">
            <h3 className="text-sm text-gray-500 mb-2">NOW</h3>
            <p className="text-gray-300 leading-relaxed">
              Currently working on software development & data engineering projects.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <div className={`w-2 h-2 ${colors.pulse} rounded-full animate-pulse`} />
              <span className={`text-xs ${colors.primary}`}>Active</span>
            </div>
          </div>

          <div className="card animate-fade-in hover-lift cursor-pointer group">
            <div className="flex items-center gap-3 mb-2">
              <Folder className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold">Portfolio</h3>
            </div>
            <p className="text-sm text-gray-500">View my latest projects</p>
          </div>

          <div className="card animate-fade-in-delay hover-lift cursor-pointer group">
            <div className="flex items-center gap-3 mb-2">
              <Code2 className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold">Playground</h3>
            </div>
            <p className="text-sm text-gray-500">Experimental code & demos</p>
          </div>

          <div className="card animate-fade-in hover-lift cursor-pointer group">
            <div className="flex items-center gap-3 mb-2">
              <BookOpen className="w-5 h-5 text-orange-400 group-hover:scale-110 transition-transform" />
              <h3 className="text-lg font-semibold">Blog</h3>
            </div>
            <p className="text-sm text-gray-500">Thoughts on tech & data</p>
          </div>

          <div className="card animate-fade-in-delay hover-lift">
            <h3 className="text-lg font-semibold mb-4">Theme</h3>
            <div className="flex gap-3">
              {themes.map((themeOption) => (
                <button
                  key={themeOption.name}
                  onClick={() => setTheme(themeOption.name as any)}
                  className={`w-10 h-10 rounded-full ${themeOption.color} hover:scale-110 transition-transform ${
                    theme === themeOption.name ? 'ring-4 ring-white/30' : ''
                  }`}
                  aria-label={`Select ${themeOption.name} theme`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
