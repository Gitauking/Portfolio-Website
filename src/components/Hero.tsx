import { Github, Linkedin, BookOpen, MessageCircle, Calendar } from 'lucide-react';
import { useTheme } from '../ThemeContext';

export default function Hero() {
  const { colors } = useTheme();

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-7xl w-full mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE TEXT */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h2 className={`${colors.primary} font-mono text-sm tracking-wider`}>WELCOME</h2>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Hi, I'm <span className={colors.primary}>Gitau Waiganjo</span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed">
                A software developer and data engineer with a strong focus on system efficiency,
                backend development, and clean, intuitive user experiences.
              </p>

              <p className="text-gray-500">
                Feel free to reach out if you have a project in mind, or just want to say hello.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="https://github.com/Gitauking" target="_blank" className="btn-secondary group">
                <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>GitHub</span>
              </a>

              <a href="https://www.linkedin.com/in/gitau-waiganjo-29a2502a1/" target="_blank" className="btn-secondary group">
                <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>LinkedIn</span>
              </a>

              <a href="https://medium.com/@gitauwaiganjo8" target="_blank" className="btn-secondary group">
                <BookOpen className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Medium</span>
              </a>

              <a href="https://discord.com/channels/@me" target="_blank" className="btn-secondary group">
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Discord</span>
              </a>

              <button className={`inline-flex items-center gap-2 px-6 py-3 ${colors.button} text-white rounded-xl transition-all duration-300 font-medium hover:shadow-lg`}>
                <Calendar className="w-5 h-5 hover:scale-110 transition-transform" />
                <span>Book a Call</span>
              </button>
            </div>
          </div>

          {/* RIGHT SIDE - IMAGE */}
          <div className="flex justify-center animate-fade-in-delay">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-3xl opacity-50 group-hover:opacity-75 blur transition duration-500" />

              <div className="relative bg-[#0f0f0f] rounded-3xl p-8 border border-gray-800">
               <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center overflow-hidden">
  <div className="avatar-container">
    <img
      src="/avatar.png"
      alt="Gitau Avatar"
      className="rounded-2xl w-[260px] h-auto object-cover"
    />
  </div>
</div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
