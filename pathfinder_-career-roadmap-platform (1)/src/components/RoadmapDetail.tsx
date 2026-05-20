import { motion } from 'motion/react';
import { X, ExternalLink } from 'lucide-react';
import { Career } from '../types';

interface RoadmapDetailProps {
  career: Career | null;
  onClose: () => void;
}

export const RoadmapDetail = ({ career, onClose }: RoadmapDetailProps) => {
  if (!career) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        className="relative w-full md:max-w-2xl bg-brand-dark h-full border-l border-white/10 shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="p-8 border-b border-white/5 flex items-center justify-between sticky top-0 bg-brand-dark z-10">
          <div>
            <h2 className="text-3xl font-display font-bold mb-1">{career.title}</h2>
            <p className="text-white/40 font-medium uppercase tracking-widest text-xs">
              {career.category} • {career.difficulty} • {career.salary}
            </p>
          </div>
          <button onClick={onClose} className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto p-8 custom-scrollbar space-y-8">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/30 mb-3">
              Essential Topics to Learn
            </h3>
            <p className="text-sm text-white/50 mb-6 leading-relaxed">
              Below are the absolute core areas to master for this role.
            </p>

            {/* View Full Roadmap Button */}
            {career.roadmapShUrl && (
              <a
                href={career.roadmapShUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 mb-8 rounded-xl bg-brand-amber/10 border border-brand-amber/20 text-brand-amber text-xs font-bold uppercase tracking-widest hover:bg-brand-amber hover:text-brand-dark transition-all duration-300 shadow-[0_4px_20px_rgba(245,166,35,0.1)] group"
              >
                View Full Roadmap on roadmap.sh
                <ExternalLink size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </a>
            )}

            {/* Topics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {career.topics.map((topic, idx) => (
                <div
                  key={topic.id}
                  className="flex items-center gap-4 p-5 rounded-2xl border bg-white/5 border-white/10 hover:border-brand-amber/30 transition-all duration-300"
                >
                  <div className="font-mono text-xs text-brand-amber font-bold shrink-0">
                    {(idx + 1).toString().padStart(2, '0')}
                  </div>
                  <span className="font-display font-semibold text-white">
                    {topic.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
