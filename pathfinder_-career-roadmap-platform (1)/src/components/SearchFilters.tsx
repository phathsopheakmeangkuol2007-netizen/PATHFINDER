import { Search, SlidersHorizontal } from 'lucide-react';

interface SearchFiltersProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  categoryFilter: string;
  setCategoryFilter: (category: string) => void;
}

const categories = ['All', 'Software Engineer', 'Cloud Computing', 'Networking', 'Cyber Security', 'Database', 'Design', 'Engineering'];

export const SearchFilters = ({ searchQuery, setSearchQuery, categoryFilter, setCategoryFilter }: SearchFiltersProps) => {
  return (
    <div className="bg-brand-dark/80 backdrop-blur-md border-y border-white/5 sticky top-[72px] z-40">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
          {/* Search */}
          <div className="relative w-full md:max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-brand-amber transition-colors" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search careers (e.g. Cloud Security Engineer)"
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:border-brand-amber transition-all font-medium placeholder:text-white/20"
            />
          </div>

          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap border ${
                  categoryFilter === cat 
                    ? 'bg-brand-amber text-brand-dark border-brand-amber amber-glow' 
                    : 'bg-white/5 text-white/40 border-white/10 hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
            <button className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/40 hover:text-white transition-colors">
              <SlidersHorizontal size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
