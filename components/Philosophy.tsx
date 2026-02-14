import React from 'react';

const Philosophy: React.FC = () => {
  return (
    <section 
      className="relative py-32 px-6 md:px-12 bg-fixed bg-center bg-cover"
      style={{ backgroundImage: 'url("/assets/philosophy_bg.jpg")' }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="container mx-auto max-w-5xl text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-serif font-medium text-white leading-snug tracking-tight">
          "Nous croyons fermement en une industrie locale forte, compétitive et tournée vers l’avenir."
        </h2>
        <div className="w-24 h-1 bg-gfi-leafGreen mx-auto mt-8 rounded-full"></div>
      </div>
    </section>
  );
};

export default Philosophy;
