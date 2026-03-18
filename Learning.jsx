import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ value, onChange, placeholder }) => {
  return (
    <div className="relative max-w-xl mx-auto">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="text-slate-500" size={20} />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || "Tìm kiếm thuật ngữ..."}
        className="block w-full pl-11 pr-4 py-4 bg-dark-card border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-2xl text-white placeholder-slate-500"
      />
    </div>
  );
};

export default SearchBar;
