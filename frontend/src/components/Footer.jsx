import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Mail, Github, Linkedin } from 'lucide-react';
import { Separator } from './ui/separator';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      title: 'Esplora',
      links: [
        { label: 'Home', path: '/' },
        { label: 'Timeline Storica', path: '/timeline' },
        { label: 'Matera', path: '/matera' },
        { label: 'Antiche Civiltà', path: '/ancient-civilizations' },
        { label: 'Città Spugna', path: '/sponge-cities' },
      ]
    },
    {
      title: 'Risorse',
      links: [
        { label: 'Timeline Interattiva', path: '/timeline' },
        { label: 'Casi di Studio', path: '/sponge-cities' },
        { label: 'Soluzioni Sostenibili', path: '/sponge-cities' },
      ]
    }
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-cyan-950 to-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Droplets className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold">Nel Segno dell'Acqua</span>
            </Link>
            <p className="text-cyan-200 leading-relaxed mb-6">
              Un viaggio attraverso 8.000 anni di storia: dalla venerazione dell'acqua nelle civiltà antiche alle soluzioni sostenibili del futuro. Scopri come questa risorsa vitale ha plasmato il nostro mondo.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-cyan-500/20 hover:bg-cyan-500 flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-cyan-500/20 hover:bg-cyan-500 flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-cyan-500/20 hover:bg-cyan-500 flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Sections */}
          {sections.map((section, idx) => (
            <div key={idx}>
              <h3 className="text-lg font-bold mb-4 text-cyan-300">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <Link
                      to={link.path}
                      className="text-cyan-100 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="bg-cyan-800/50 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-cyan-200 text-sm">
          <p>© {currentYear} Nel Segno dell'Acqua. Progetto Scolastico.</p>
          <p className="text-center">
            Realizzato con passione per la conservazione dell'acqua e la sostenibilità ambientale
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;