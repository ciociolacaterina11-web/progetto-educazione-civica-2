import React from 'react';
import { Landmark, Scroll, Sparkles, Crown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { mockData } from '../mock';

const AncientCivilizations = () => {
  const { ancientCivilizations } = mockData;

  const getIcon = (idx) => {
    const icons = [Sparkles, Scroll, Landmark, Crown];
    const Icon = icons[idx];
    return <Icon className="w-6 h-6 text-white" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-cyan-50">
      {/* Header */}
      <div className="relative py-20 px-6 bg-gradient-to-br from-cyan-700 via-blue-700 to-cyan-800 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            backgroundSize: '60px 60px'
          }} />
        </div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <Landmark className="w-16 h-16 text-white mx-auto mb-6" />
          <h1 className="text-6xl font-bold text-white mb-6">{ancientCivilizations.title}</h1>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto">{ancientCivilizations.subtitle}</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <Tabs defaultValue="0" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 gap-2 h-auto bg-transparent mb-12">
            {ancientCivilizations.sections.map((section, idx) => (
              <TabsTrigger
                key={section.id}
                value={idx.toString()}
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-blue-600 data-[state=active]:text-white py-4 px-6 rounded-lg transition-all duration-300 hover:scale-105"
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="font-semibold">{section.civilization}</span>
                  <span className="text-xs opacity-80">{section.period}</span>
                </div>
              </TabsTrigger>
            ))}
          </TabsList>

          {ancientCivilizations.sections.map((section, idx) => (
            <TabsContent key={section.id} value={idx.toString()} className="mt-0">
              <div className="grid md:grid-cols-2 gap-12 items-start">
                {/* Image */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl group order-2 md:order-1">
                  <img
                    src={section.image}
                    alt={section.title}
                    className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <Badge className="mb-3 bg-cyan-500/90 text-white border-none">
                      {section.period}
                    </Badge>
                    {section.location && (
                      <p className="text-cyan-100 text-sm">{section.location}</p>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="order-1 md:order-2">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                      {getIcon(idx)}
                    </div>
                    <div>
                      <h2 className="text-4xl font-bold text-slate-900">{section.title}</h2>
                    </div>
                  </div>

                  <p className="text-lg text-slate-700 leading-relaxed mb-8">{section.description}</p>

                  {/* Discoveries */}
                  {section.discoveries && (
                    <Card className="mb-6 border-cyan-200 bg-gradient-to-br from-cyan-50 to-blue-50">
                      <CardHeader>
                        <CardTitle className="text-cyan-800 flex items-center gap-2">
                          <Sparkles className="w-5 h-5" />
                          Scoperte Archeologiche
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {section.discoveries.map((discovery, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                              <span className="text-slate-700">{discovery}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )}

                  {/* Philosophers */}
                  {section.philosophers && (
                    <Card className="mb-6 border-cyan-200">
                      <CardHeader>
                        <CardTitle className="text-cyan-800 flex items-center gap-2">
                          <Scroll className="w-5 h-5" />
                          Filosofi e Pensatori
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {section.philosophers.map((phil, i) => (
                          <div key={i}>
                            <h4 className="font-semibold text-slate-900 mb-2">{phil.name}</h4>
                            <p className="text-slate-700 text-sm">{phil.contribution}</p>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  )}

                  {/* Governance */}
                  {section.governance && (
                    <Card className="mb-6 border-cyan-200 bg-gradient-to-br from-blue-50 to-cyan-50">
                      <CardHeader>
                        <CardTitle className="text-cyan-800">{section.governance.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-slate-700">{section.governance.description}</p>
                        <div className="p-4 bg-white rounded-lg border border-cyan-200">
                          <p className="text-sm font-semibold text-cyan-700 mb-2">{section.governance.magistrates}</p>
                          <p className="text-sm text-slate-600">{section.governance.impact}</p>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Aspects */}
                  {section.aspects && (
                    <Card className="mb-6 border-cyan-200">
                      <CardHeader>
                        <CardTitle className="text-cyan-800">Aspetti Culturali</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {section.aspects.map((aspect, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <div className="w-2 h-2 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                              <span className="text-slate-700">{aspect}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )}

                  {/* Monument */}
                  {section.monument && (
                    <Card className="border-2 border-cyan-300 bg-gradient-to-br from-cyan-50 to-blue-100">
                      <CardContent className="p-6">
                        <h4 className="font-bold text-slate-900 text-lg mb-2">{section.monument.name}</h4>
                        <p className="text-sm text-cyan-700 mb-3">{section.monument.location}</p>
                        <p className="text-slate-700 leading-relaxed">{section.monument.symbolism}</p>
                      </CardContent>
                    </Card>
                  )}

                  {/* Infrastructure */}
                  {section.infrastructure && (
                    <div className="space-y-4">
                      {section.infrastructure.map((infra, i) => (
                        <Card key={i} className="border-cyan-200 hover:shadow-lg transition-shadow duration-300">
                          <CardContent className="p-6">
                            <h4 className="font-bold text-cyan-800 text-lg mb-2">{infra.type}</h4>
                            <p className="text-slate-700 mb-2">{infra.description}</p>
                            <p className="text-sm text-cyan-600 italic">{infra.impact}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}

                  {/* Significance/Legacy */}
                  {(section.significance || section.legacy) && (
                    <div className="mt-6 p-6 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl">
                      <p className="text-white text-lg leading-relaxed italic">
                        "{section.significance || section.legacy}"
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default AncientCivilizations;