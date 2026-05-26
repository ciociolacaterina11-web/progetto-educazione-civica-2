import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Droplets, ArrowRight, Clock, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { mockData } from '../mock';

const Home = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % mockData.hero.images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Images with Crossfade */}
        <div className="absolute inset-0">
          {mockData.hero.images.map((img, idx) => (
            <div
              key={idx}
              className="absolute inset-0 transition-opacity duration-2000"
              style={{
                opacity: currentImage === idx ? 1 : 0,
                backgroundImage: `url(${img})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
          ))}
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/80 via-blue-900/70 to-cyan-900/80" />
        </div>

        {/* Hero Content */}
        <div className={`relative z-10 max-w-5xl mx-auto px-6 text-center transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="flex items-center justify-center mb-8 gap-3">
            <Droplets className="w-16 h-16 text-cyan-300 animate-pulse" />
          </div>
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            {mockData.hero.title}
          </h1>
          <p className="text-2xl md:text-3xl text-cyan-100 mb-8 font-light">
            {mockData.hero.subtitle}
          </p>
          <p className="text-lg text-cyan-50 max-w-3xl mx-auto mb-12 leading-relaxed">
            {mockData.hero.description}
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/timeline">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl">
                Esplora la Storia
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/sponge-cities">
              <Button size="lg" variant="outline" className="border-2 border-cyan-300 text-white hover:bg-cyan-500/20 px-8 py-6 text-lg transition-all duration-300 hover:scale-105">
                Il Futuro Sostenibile
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-300 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-cyan-300 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Timeline Preview Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-slate-50 to-cyan-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-slate-900 mb-4">
              Un Viaggio nella Storia
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Dall'acqua sacra del Neolitico alle città spugna del futuro
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {mockData.timeline.slice(0, 3).map((event, idx) => (
              <Card
                key={event.id}
                className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-none overflow-hidden"
                style={{
                  animationDelay: `${idx * 200}ms`,
                  animation: 'fadeInUp 0.8s ease-out forwards',
                  opacity: 0
                }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/90 via-cyan-900/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 text-cyan-200 mb-2">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-medium">{event.period}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white">{event.era}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold text-slate-900 mb-3">{event.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{event.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/timeline">
              <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700 text-white transition-all duration-300 hover:scale-105">
                Vedi Timeline Completa
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Key Destinations */}
      <section className="py-20 px-6 bg-gradient-to-b from-cyan-50 to-blue-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-slate-900 mb-4">
              Esplora i Temi Principali
            </h2>
            <p className="text-xl text-slate-600">
              Approfondisci le storie dell'acqua attraverso civiltà e innovazione
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Matera Card */}
            <Link to="/matera" className="group">
              <Card className="overflow-hidden h-full hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-none">
                <div className="relative h-80">
                  <img
                    src={mockData.matera.hero_image}
                    alt="Matera"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-900/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-2 text-cyan-200 mb-3">
                      <MapPin className="w-5 h-5" />
                      <span className="font-medium">Matera, Italia</span>
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-3">{mockData.matera.title}</h3>
                    <p className="text-cyan-100 text-sm">{mockData.matera.subtitle}</p>
                  </div>
                </div>
                <CardContent className="p-6 bg-white">
                  <p className="text-slate-700 leading-relaxed">{mockData.matera.intro}</p>
                </CardContent>
              </Card>
            </Link>

            {/* Ancient Civilizations Card */}
            <Link to="/ancient-civilizations" className="group">
              <Card className="overflow-hidden h-full hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-none">
                <div className="relative h-80">
                  <img
                    src="https://images.pexels.com/photos/21430822/pexels-photo-21430822.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                    alt="Antiche Civiltà"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/90 via-cyan-900/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-2 text-cyan-200 mb-3">
                      <Clock className="w-5 h-5" />
                      <span className="font-medium">6000 a.C. - 476 d.C.</span>
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-3">{mockData.ancientCivilizations.title}</h3>
                    <p className="text-cyan-100 text-sm">{mockData.ancientCivilizations.subtitle}</p>
                  </div>
                </div>
                <CardContent className="p-6 bg-white">
                  <p className="text-slate-700 leading-relaxed">
                    Dal culto dell'acqua nel Neolitico fino all'ingegneria romana, scopri come le antiche civiltà veneravano e gestivano questa risorsa vitale.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Home;