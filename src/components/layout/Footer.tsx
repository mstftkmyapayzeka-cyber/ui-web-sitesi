import { Globe, Mail, Twitter, Linkedin, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
    return (
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
            <div className="container-custom py-8 md:py-12">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <Globe className="h-6 w-6 text-primary-600" />
                            <span className="font-serif text-xl font-bold">IR Insight</span>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Uluslararası İlişkiler disiplini için güncel makaleler, analizler ve öğretici içerikler sunan kapsamlı portal.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Bölümler</h3>
                        <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                            <li><Link to="/articles" className="hover:text-primary-600">Makaleler</Link></li>
                            <li><Link to="/news" className="hover:text-primary-600">Gelişmeler</Link></li>
                            <li><Link to="/analysis" className="hover:text-primary-600">Analizler</Link></li>
                            <li><Link to="/learning" className="hover:text-primary-600">Uİ Öğren</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Kaynaklar</h3>
                        <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                            <li><Link to="/podcasts" className="hover:text-primary-600">Podcastler</Link></li>
                            <li><Link to="/resources" className="hover:text-primary-600">Kitaplar & Araçlar</Link></li>
                            <li><Link to="/about" className="hover:text-primary-600">Hakkında</Link></li>
                            <li><Link to="/admin" className="hover:text-primary-600 font-medium text-primary-600">Yönetici Paneli</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">İletişim</h3>
                        <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                <span>iletisim@irinsight.com</span>
                            </li>
                            <li className="flex gap-4 pt-2">
                                <a href="#" className="hover:text-primary-600"><Twitter className="h-5 w-5" /></a>
                                <a href="#" className="hover:text-primary-600"><Linkedin className="h-5 w-5" /></a>
                                <a href="#" className="hover:text-primary-600"><Facebook className="h-5 w-5" /></a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-slate-200 dark:border-slate-800 pt-8 text-center text-sm text-slate-500 dark:text-slate-400">
                    <p>&copy; {new Date().getFullYear()} IR Insight. Tüm hakları saklıdır.</p>
                </div>
            </div>
        </footer>
    );
}
