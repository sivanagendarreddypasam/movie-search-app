import { Film } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-black/50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Film className="w-8 h-8 text-red-600" />
            <span className="text-xl font-bold tracking-tight text-white">
              Cine<span className="text-red-600">Search</span>
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
