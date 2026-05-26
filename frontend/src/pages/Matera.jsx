import React from 'react';
import { Building2, Droplets, Users, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { mockData } from '../mock';

const StatCard = ({ label, value, unit }) => (
  <div className="text-center p-6 bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl border border-cyan-200 transition-all duration-300 hover:scale-105 hover:shadow-lg">
    <div className="text-4xl font-bold text-cyan-700 mb-2">{value}</div>
    <div className="text-sm text-slate-600 font-medium">{unit}</div>
    <div className="text-xs text-slate-500 mt-1">{label}</div>
  </div>
);

const Matera = () => {
  const { matera } = mockData;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-cyan-50">
      {/* Hero Section */}
      <div className="relative h-[70vh] overflow-hidden">
        <img
          src={matera.hero_image}
          alt="Matera"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-900/60 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-6 max-w-4xl">
            <Badge className="mb-6 text-base px-6 py-2 bg-cyan-500/90 text-white border-none">
              Patrimonio UNESCO
            </Badge>
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">{matera.title}</h1>
            <p className="text-2xl text-cyan-100 mb-4">{matera.subtitle}</p>
            <p className="text-lg text-cyan-50 max-w-3xl mx-auto leading-relaxed">{matera.intro}</p>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        {matera.sections.map((section, idx) => (
          <div key={section.id} className="mb-24 last:mb-0">
            <div className={`grid md:grid-cols-2 gap-12 items-center ${
              idx % 2 === 1 ? 'md:flex-row-reverse' : ''
            }`}>
              {/* Image */}
              <div className={`${idx % 2 === 1 ? 'md:order-2' : ''}`}>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                  <img
                    src={section.image}
                    alt={section.title}
                    className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/60 to-transparent" />
                </div>
              </div>

              {/* Content */}
              <div className={`${idx % 2 === 1 ? 'md:order-1' : ''}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                    {idx === 0 && <Building2 className="w-6 h-6 text-white" />}
                    {idx === 1 && <Droplets className="w-6 h-6 text-white" />}
                    {idx === 2 && <Users className="w-6 h-6 text-white" />}
                  </div>
                  <Badge variant="outline" className="text-cyan-700 border-cyan-300">
                    Sezione {section.id}
                  </Badge>
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-3">{section.title}</h2>
                <p className="text-xl text-cyan-600 mb-6 font-medium">{section.subtitle}</p>
                <p className="text-slate-700 leading-relaxed mb-6 text-lg">{section.description}</p>

                {/* Key Points */}
                {section.keyPoints && (
                  <div className="space-y-3 mb-6">
                    {section.keyPoints.map((point, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                        <p className="text-slate-700">{point}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Stats */}
                {section.stats && (
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {section.stats.map((stat, i) => (
                      <StatCard key={i} {...stat} />
                    ))}
                  </div>
                )}

                {/* Features */}
                {section.features && (
                  <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200">
                    <CardHeader>
                      <CardTitle className="text-cyan-800">Caratteristiche Principali</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {section.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <TrendingUp className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                            <span className="text-slate-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

                {/* Quote */}
                {section.quote && (
                  <div className="mt-6 p-6 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl">
                    <p className="text-white text-lg italic leading-relaxed">"{section.quote}"</p>
                  </div>
                )}
              </div>
            </div>

            {idx < matera.sections.length - 1 && (
              <Separator className="mt-20 bg-cyan-200" />
            )}
          </div>
        ))}
      </div>

      {/* Conclusion */}
      <div className="bg-gradient-to-br from-cyan-600 via-blue-600 to-cyan-700 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Droplets className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-white mb-6">
            Un Modello di Resilienza Millenaria
          </h2>
          <p className="text-xl text-cyan-100 leading-relaxed">
            L'esperienza di Matera ci insegna che la gestione collettiva, l'ingegno tecnologico e il rispetto per le risorse naturali sono la chiave per la sopravvivenza e la prosperità delle comunità.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Matera;