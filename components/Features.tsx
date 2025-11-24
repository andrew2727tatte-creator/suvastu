import React from 'react';
import { FEATURES_LIST } from '../constants';

const Features: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-brand-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Experience Luxury<br/>Like Never Before</h2>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Suvastu Marriage Hall provides a seamless blend of traditional charm and modern convenience. 
              Whether it's an intimate ring ceremony or a grand wedding reception, our versatile spaces 
              adapt to your vision.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {FEATURES_LIST.map((feature, index) => (
                <div key={index} className="flex flex-col items-start p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-brand-100 p-3 rounded-full text-brand-600 mb-4">
                    <feature.icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
             <div className="absolute -top-4 -left-4 w-24 h-24 bg-brand-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
             <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://picsum.photos/400/500?random=1" 
                alt="Hall Interior" 
                className="rounded-2xl shadow-xl w-full h-64 object-cover transform translate-y-8"
              />
              <img 
                src="https://picsum.photos/400/500?random=2" 
                alt="Lawn Setup" 
                className="rounded-2xl shadow-xl w-full h-64 object-cover"
              />
               <img 
                src="https://picsum.photos/400/500?random=3" 
                alt="Dining" 
                className="rounded-2xl shadow-xl w-full h-64 object-cover transform translate-y-8"
              />
              <img 
                src="https://picsum.photos/400/500?random=4" 
                alt="Decor" 
                className="rounded-2xl shadow-xl w-full h-64 object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;