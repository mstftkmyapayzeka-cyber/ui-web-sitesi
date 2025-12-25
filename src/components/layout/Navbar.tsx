import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, FileText, BookOpen, GraduationCap, Radio, Library } from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';
import { SearchBar } from '../common/SearchBar';
import { cn } from '../../lib/utils';

const navItems = [
    { name: 'Makaleler', path: '/articles', icon: FileText },
    { name: 'Gelişmeler', path: '/news', icon: Globe },
    { name: 'Analizler', path: '/analysis', icon: BookOpen },
    { name: 'Uİ Öğren', path: '/learning', icon: GraduationCap },
    { name: 'Podcastler', path: '/podcasts', icon: Radio },
    { name: 'Kaynaklar', path: '/resources', icon: Library },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={cn(
            "sticky top-0 z-[100] w-full transition-all duration-300",
            scrolled
                ? "py-2 glass border-b shadow-lg shadow-slate-900/5"
                : "py-4 bg-transparent border-b border-transparent"
        )}>
            <div className="container-custom flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link to="/" className="flex items-center space-x-3 group">
                        <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-600/20 group-hover:scale-110 transition-transform duration-300">
                            <Globe className="h-6 w-6" />
                        </div>
                        <span className="hidden font-serif text-2xl font-bold tracking-tight sm:inline-block">
                            <span className="text-slate-900 dark:text-white">IR</span>
                            <span className="text-primary-600"> Insight</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex lg:items-center lg:gap-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={cn(
                                    "px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 relative group/nav",
                                    location.pathname === item.path
                                        ? "text-primary-600 bg-primary-500/5"
                                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                                )}
                            >
                                {item.name}
                                <span className={cn(
                                    "absolute bottom-2 left-4 right-4 h-0.5 bg-primary-600 rounded-full transition-transform duration-300 origin-left scale-x-0 group-hover/nav:scale-x-100",
                                    location.pathname === item.path && "scale-x-100"
                                )} />
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="hidden lg:flex lg:items-center lg:gap-6">
                    <SearchBar />
                    <div className="w-px h-6 bg-slate-200 dark:bg-slate-800" />
                    <ThemeToggle />
                </div>

                {/* Mobile Menu Button */}
                <div className="flex items-center gap-3 lg:hidden">
                    <ThemeToggle />
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="w-10 h-10 inline-flex items-center justify-center rounded-xl glass text-slate-700 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
                    >
                        <span className="sr-only">Open main menu</span>
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden absolute top-full left-0 right-0 mt-2 mx-4 p-4 rounded-2xl glass border shadow-2xl animate-reveal">
                    <div className="space-y-2">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold transition-all",
                                    location.pathname === item.path
                                        ? "bg-primary-600 text-white shadow-lg shadow-primary-600/20"
                                        : "text-slate-700 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                                )}
                            >
                                <item.icon className="h-5 w-5" />
                                {item.name}
                            </Link>
                        ))}
                        <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-4">
                            <SearchBar />
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
