import { Menu, ShoppingBag, Home, Utensils, Calendar, Image as ImageIcon } from 'lucide-react';

interface NavProps {
  currentView: string;
  setView: (view: string) => void;
}

export function TopNav() {
  return (
    <header className="bg-stone-50/80 dark:bg-stone-900/80 backdrop-blur-md border-b border-stone-200 dark:border-stone-800 fixed top-0 w-full z-50 flex justify-between items-center px-5 h-16">
      <button className="text-[#8E3E2B] dark:text-[#A65441] hover:opacity-70 transition-opacity p-2 -ml-2">
        <Menu className="w-6 h-6" />
      </button>
      <h1 className="text-xl font-serif font-bold text-[#8E3E2B] dark:text-stone-100 tracking-widest uppercase">
        La Chicchera
      </h1>
      <button className="text-[#8E3E2B] dark:text-[#A65441] hover:opacity-70 transition-opacity p-2 -mr-2">
        <ShoppingBag className="w-6 h-6" />
      </button>
    </header>
  );
}

export function DesktopNav({ currentView, setView }: NavProps) {
  return (
    <nav className="hidden md:flex justify-center items-center gap-xl py-lg bg-surface-container-lowest sticky top-16 z-40 shadow-sm">
      <button 
        onClick={() => setView('home')}
        className={`font-label-caps text-label-caps transition-colors ${currentView === 'home' ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
      >
        Home
      </button>
      <button 
        onClick={() => setView('menu')}
        className={`font-label-caps text-label-caps transition-colors ${currentView === 'menu' ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
      >
        Menu
      </button>
      <button 
        onClick={() => setView('book')}
        className={`font-label-caps text-label-caps transition-colors ${currentView === 'book' ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
      >
        Book
      </button>
      <button 
        onClick={() => setView('gallery')}
        className={`font-label-caps text-label-caps transition-colors ${currentView === 'gallery' ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-primary'}`}
      >
        Gallery
      </button>
    </nav>
  );
}

export function BottomNav({ currentView, setView }: NavProps) {
  return (
    <nav className="md:hidden bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur-lg border-t border-stone-200 dark:border-stone-800 fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 px-4 pb-safe shadow-none">
      <button 
        onClick={() => setView('home')}
        className={`flex flex-col items-center justify-center transition-transform ${currentView === 'home' ? 'text-[#8E3E2B] dark:text-[#A65441] font-bold scale-95' : 'text-stone-400 dark:text-stone-500 hover:text-[#8E3E2B] dark:hover:text-[#A65441]'}`}
      >
        <Home className="w-5 h-5 mb-1" />
        <span className="font-serif text-[11px] uppercase tracking-tighter text-stone-900 dark:text-stone-100">Home</span>
      </button>
      <button 
        onClick={() => setView('menu')}
        className={`flex flex-col items-center justify-center transition-transform ${currentView === 'menu' ? 'text-[#8E3E2B] dark:text-[#A65441] font-bold scale-95' : 'text-stone-400 dark:text-stone-500 hover:text-[#8E3E2B] dark:hover:text-[#A65441]'}`}
      >
        <Utensils className="w-5 h-5 mb-1" />
        <span className="font-serif text-[11px] uppercase tracking-tighter text-stone-900 dark:text-stone-100">Menu</span>
      </button>
      <button 
        onClick={() => setView('book')}
        className={`flex flex-col items-center justify-center transition-transform ${currentView === 'book' ? 'text-[#8E3E2B] dark:text-[#A65441] font-bold scale-95' : 'text-stone-400 dark:text-stone-500 hover:text-[#8E3E2B] dark:hover:text-[#A65441]'}`}
      >
        <Calendar className="w-5 h-5 mb-1" />
        <span className="font-serif text-[11px] uppercase tracking-tighter text-stone-900 dark:text-stone-100">Book</span>
      </button>
      <button 
        onClick={() => setView('gallery')}
        className={`flex flex-col items-center justify-center transition-transform ${currentView === 'gallery' ? 'text-[#8E3E2B] dark:text-[#A65441] font-bold scale-95' : 'text-stone-400 dark:text-stone-500 hover:text-[#8E3E2B] dark:hover:text-[#A65441]'}`}
      >
        <ImageIcon className="w-5 h-5 mb-1" />
        <span className="font-serif text-[11px] uppercase tracking-tighter text-stone-900 dark:text-stone-100">Gallery</span>
      </button>
    </nav>
  );
}
