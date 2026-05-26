import React, { useEffect, useRef, useState } from 'react';
import { Clock, MapPin, Info } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockData } from '../mock';

const Timeline = () => {
  const [visibleItems, setVisibleItems] = useState([]);
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = entry.target.getAttribute('data-index');
            setVisibleItems((prev) => [...new Set([...prev, parseInt(idx)])]);
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll('.timeline-item');
    elements.forEach((el) => observerRef.current.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 via-blue-50 to-slate-100">
      {/* Header */}
      <div className="relative py-20 px-6 bg-gradient-to-br from-cyan-600 via-blue-600 to-cyan-700 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="flex items-center justify-center mb-6">
            <Clock className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-6xl font-bold text-white mb-6">Timeline Storica</h1>
          <p className="text-xl text-cyan-100 max-w-3xl mx-auto">
            Un viaggio attraverso 8.000 anni di storia: dalla venerazione dell'acqua nelle civiltà antiche alle soluzioni sostenibili del futuro
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 via-blue-500 to-cyan-600 transform md:-translate-x-1/2" />

          {mockData.timeline.map((event, idx) => (
            <div
              key={event.id}
              className="timeline-item relative mb-16 last:mb-0"
              data-index={idx}
            >
              <div className={`md:flex items-center ${
                idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}>
                {/* Content */}
                <div className={`md:w-5/12 ${
                  idx % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                }`}>
                  <Card className={`overflow-hidden transition-all duration-1000 hover:shadow-2xl border-none ${
                    visibleItems.includes(idx)
                      ? 'opacity-100 translate-x-0'
                      : `opacity-0 ${idx % 2 === 0 ? '-translate-x-20' : 'translate-x-20'}`
                  }`}>
                    <div className="relative h-64 overflow-hidden group">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/90 via-transparent to-transparent" />
                      <Badge className="absolute top-4 left-4 bg-cyan-500/90 text-white border-none">
                        {event.era}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 text-cyan-600 mb-3">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-semibold">{event.period}</span>
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-4">{event.title}</h3>
                      <p className="text-slate-700 mb-4 leading-relaxed">{event.description}</p>
                      <div className="flex items-start gap-2 p-4 bg-cyan-50 rounded-lg border border-cyan-200">
                        <Info className="w-5 h-5 text-cyan-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-slate-700 leading-relaxed">{event.details}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center z-10">
                  <div className={`w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 border-4 border-white shadow-lg transition-all duration-1000 ${
                    visibleItems.includes(idx) ? 'scale-100' : 'scale-0'
                  }`} />
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-5/12" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline;