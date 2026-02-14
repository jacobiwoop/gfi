import React from 'react';
import { Factory, TrendingUp, Award, Globe } from 'lucide-react';
import { Metric } from '../types';

const metricsData: Metric[] = [
  { id: 1, value: '82%', label: 'Efficiency Gain', icon: Factory },
  { id: 2, value: '93%', label: 'Client Satisfaction', icon: Award },
  { id: 3, value: '6', label: 'Continents Served', icon: Globe },
  { id: 4, value: '1,200+', label: 'Projects Delivered', icon: TrendingUp },
  { id: 5, value: '75%', label: 'Return Rate', icon: TrendingUp },
];

const Metrics: React.FC = () => {
  return (
    <section className="bg-white pb-20 pt-4 px-4 md:px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="border border-slate-200 rounded-[2.5rem] py-10 px-8 md:px-12 bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 items-start">
            {metricsData.map((metric, index) => (
              <div 
                key={metric.id} 
                className="flex flex-col items-start text-left space-y-2 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h3 className="text-3xl lg:text-4xl font-serif italic text-gfi-blue">{metric.value}</h3>
                <p className="text-xs text-gray-500 font-medium leading-snug max-w-[120px]">
                  {metric.id === 1 && "of partners report immediate clarity in production."}
                  {metric.id === 2 && "report feeling more accountable for eco-goals."}
                  {metric.id === 3 && "global hubs focused on diverse conversations."}
                  {metric.id === 4 && "hours of engineered solutions hosted."}
                  {metric.id === 5 && "return for a second project cycle."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Metrics;