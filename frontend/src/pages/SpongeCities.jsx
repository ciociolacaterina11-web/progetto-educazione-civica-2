import React, { useState, useEffect, useRef } from 'react';
import { 
  Droplets, AlertTriangle, CloudRain, Thermometer, TrendingDown, 
  Gauge, RefreshCw, CheckCircle2, XCircle, MapPin, Leaf, ArrowDown 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import { mockData } from '../mock';

const SpongeCities = () => {
  const { spongeCities } = mockData;
  const [visibleBenefits, setVisibleBenefits] = useState(false);
  const benefitsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleBenefits(true);
        }
      },
      { threshold: 0.3 }
    );

    if (benefitsRef.current) {
      observer.observe(benefitsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getProblemIcon = (iconName) => {
    const icons = {
      Road: () => <div className="text-2xl">🛣️</div>,
      ArrowDown: () => <ArrowDown className="w-6 h-6 text-red-500" />,
      AlertTriangle: () => <AlertTriangle className="w-6 h-6 text-red-500" />,
      CloudRain: () => <CloudRain className="w-6 h-6 text-red-500" />,
      Thermometer: () => <Thermometer className="w-6 h-6 text-red-500" />,
    };
    const IconComponent = icons[iconName] || icons.AlertTriangle;
    return <IconComponent />;
  };

  const getPillarIcon = (iconName) => {
    const icons = {
      Gauge: Gauge,
      TrendingDown: TrendingDown,
      Droplets: Droplets,
      RefreshCw: RefreshCw,
    };
    const Icon = icons[iconName];
    return <Icon className="w-8 h-8 text-white" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-cyan-50">
      {/* Hero */}
      <div className="relative py-24 px-6 bg-gradient-to-br from-cyan-600 via-blue-600 to-cyan-700 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
        </div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <Leaf className="w-20 h-20 text-white mx-auto mb-6" />
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">{spongeCities.title}</h1>
          <p className="text-2xl text-cyan-100 mb-8">{spongeCities.subtitle}</p>
          <p className="text-lg text-cyan-50 max-w-3xl mx-auto leading-relaxed">{spongeCities.intro}</p>
        </div>
      </div>

      {/* Challenge Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900 mb-4">{spongeCities.challenge.title}</h2>
          <p className="text-xl text-slate-600">Le problematiche della città tradizionale</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {spongeCities.challenge.problems.map((problem, idx) => (
            <Card
              key={idx}
              className="border-2 border-red-200 hover:border-red-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              style={{
                animation: `fadeInUp 0.6s ease-out ${idx * 100}ms forwards`,
                opacity: 0
              }}
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center mb-4">
                  {getProblemIcon(problem.icon)}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{problem.issue}</h3>
                <p className="text-slate-600 leading-relaxed">{problem.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Concept Section */}
      <div className="bg-gradient-to-b from-cyan-50 to-blue-100 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 text-base px-6 py-2 bg-cyan-600 text-white">La Soluzione</Badge>
            <h2 className="text-5xl font-bold text-slate-900 mb-6">{spongeCities.concept.title}</h2>
            <p className="text-xl text-slate-700 max-w-4xl mx-auto leading-relaxed">{spongeCities.concept.definition}</p>
          </div>

          {/* 4 Pillars */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {spongeCities.concept.pillars.map((pillar, idx) => (
              <Card
                key={idx}
                className="border-none overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className={`p-8 bg-gradient-to-br ${pillar.color} text-center`}>
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
                    {getPillarIcon(pillar.icon)}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{pillar.title}</h3>
                  <p className="text-cyan-50 leading-relaxed">{pillar.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Solutions Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900 mb-4">Soluzioni Concrete</h2>
          <p className="text-xl text-slate-600">Tecnologie e strategie per città resilienti</p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {spongeCities.solutions.map((solution, idx) => (
            <AccordionItem
              key={solution.id}
              value={`solution-${solution.id}`}
              className="border-2 border-cyan-200 rounded-xl overflow-hidden bg-white hover:shadow-lg transition-shadow duration-300"
            >
              <AccordionTrigger className="px-6 py-4 hover:no-underline group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                    {solution.id}
                  </div>
                  <div className="text-left">
                    <h3 className="text-2xl font-bold text-slate-900 group-hover:text-cyan-700 transition-colors">
                      {solution.title}
                    </h3>
                    {solution.model && (
                      <p className="text-sm text-cyan-600 mt-1">Modello: {solution.model}</p>
                    )}
                  </div>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <img
                      src={solution.image}
                      alt={solution.title}
                      className="w-full h-64 object-cover rounded-xl shadow-lg mb-4"
                    />
                    <p className="text-slate-700 leading-relaxed text-lg">{solution.description}</p>
                  </div>
                  <div className="space-y-6">
                    {solution.howItWorks && (
                      <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200">
                        <CardHeader>
                          <CardTitle className="text-cyan-800">Come Funziona</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                            <div>
                              <p className="font-semibold text-slate-900">Condizioni Normali</p>
                              <p className="text-sm text-slate-600">{solution.howItWorks.normal}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <CloudRain className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
                            <div>
                              <p className="font-semibold text-slate-900">Durante le Piogge</p>
                              <p className="text-sm text-slate-600">{solution.howItWorks.rain}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                    {solution.benefits && (
                      <div>
                        <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                          Benefici
                        </h4>
                        <ul className="space-y-2">
                          {solution.benefits.map((benefit, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                              <span className="text-slate-700">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {solution.pros && (
                      <div>
                        <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                          Vantaggi
                        </h4>
                        <ul className="space-y-2">
                          {solution.pros.map((pro, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                              <span className="text-slate-700">{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {solution.cons && (
                      <div>
                        <h4 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                          <XCircle className="w-5 h-5 text-orange-600" />
                          Criticità
                        </h4>
                        <ul className="space-y-2">
                          {solution.cons.map((con, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 flex-shrink-0" />
                              <span className="text-slate-700">{con}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {solution.applications && (
                      <div>
                        <h4 className="font-bold text-slate-900 mb-3">Applicazioni</h4>
                        <div className="flex flex-wrap gap-2">
                          {solution.applications.map((app, i) => (
                            <Badge key={i} variant="outline" className="border-cyan-300 text-cyan-700">
                              {app}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    {solution.materials && (
                      <div>
                        <h4 className="font-bold text-slate-900 mb-3">Materiali Utilizzati</h4>
                        <div className="flex flex-wrap gap-2">
                          {solution.materials.map((material, i) => (
                            <Badge key={i} className="bg-cyan-600 text-white">
                              {material}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Benefits Section */}
      <div ref={benefitsRef} className="bg-gradient-to-b from-blue-100 to-cyan-100 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-slate-900 mb-4">I Benefici delle Città Spugna</h2>
            <p className="text-xl text-slate-600">Un impatto positivo a 360 gradi</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Environmental */}
            <Card className={`border-none overflow-hidden transition-all duration-1000 ${
              visibleBenefits ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} style={{ transitionDelay: '0ms' }}>
              <div className="h-3 bg-gradient-to-r from-green-400 to-emerald-600" />
              <CardHeader className="bg-gradient-to-br from-green-50 to-emerald-50">
                <CardTitle className="text-2xl text-green-800 flex items-center gap-3">
                  <Leaf className="w-8 h-8" />
                  Ambientali
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 bg-white">
                <ul className="space-y-3">
                  {spongeCities.benefits.environmental.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Social */}
            <Card className={`border-none overflow-hidden transition-all duration-1000 ${
              visibleBenefits ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} style={{ transitionDelay: '200ms' }}>
              <div className="h-3 bg-gradient-to-r from-blue-400 to-cyan-600" />
              <CardHeader className="bg-gradient-to-br from-blue-50 to-cyan-50">
                <CardTitle className="text-2xl text-blue-800 flex items-center gap-3">
                  <span className="text-3xl">👥</span>
                  Sociali
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 bg-white">
                <ul className="space-y-3">
                  {spongeCities.benefits.social.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Economic */}
            <Card className={`border-none overflow-hidden transition-all duration-1000 ${
              visibleBenefits ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} style={{ transitionDelay: '400ms' }}>
              <div className="h-3 bg-gradient-to-r from-amber-400 to-orange-600" />
              <CardHeader className="bg-gradient-to-br from-amber-50 to-orange-50">
                <CardTitle className="text-2xl text-amber-800 flex items-center gap-3">
                  <span className="text-3xl">💰</span>
                  Economici
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 bg-white">
                <ul className="space-y-3">
                  {spongeCities.benefits.economic.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Case Studies */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900 mb-4">Casi di Studio Globali</h2>
          <p className="text-xl text-slate-600">Esempi virtuosi da tutto il mondo</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {spongeCities.caseStudies.map((study, idx) => (
            <Card key={study.id} className="overflow-hidden border-none hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative h-64">
                <img
                  src={study.image}
                  alt={study.city}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/90 via-cyan-900/50 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-4xl">{study.country}</span>
                    <h3 className="text-3xl font-bold text-white">{study.city}</h3>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-lg text-slate-700 mb-6 leading-relaxed">{study.description}</p>
                <div>
                  <h4 className="font-bold text-cyan-800 mb-3 flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Risultati Chiave
                  </h4>
                  <ul className="space-y-2">
                    {study.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                        <span className="text-slate-700">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Future Section */}
      <div className="bg-gradient-to-br from-cyan-600 via-blue-700 to-cyan-800 py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <Droplets className="w-20 h-20 text-white mx-auto mb-8 animate-pulse" />
          <h2 className="text-5xl font-bold text-white mb-8">{spongeCities.future.title}</h2>
          <p className="text-2xl text-cyan-100 mb-12 leading-relaxed">{spongeCities.future.vision}</p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {spongeCities.future.elements.map((element, idx) => (
              <div key={idx} className="flex items-start gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
                <CheckCircle2 className="w-6 h-6 text-cyan-300 flex-shrink-0 mt-1" />
                <p className="text-white text-left text-lg">{element}</p>
              </div>
            ))}
          </div>

          <div className="p-8 bg-white rounded-2xl shadow-2xl">
            <p className="text-2xl text-slate-800 italic leading-relaxed font-medium">
              "{spongeCities.future.quote}"
            </p>
          </div>
        </div>
      </div>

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

export default SpongeCities;