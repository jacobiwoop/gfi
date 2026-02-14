import React from 'react';
import Hero from '../components/Hero';
import Metrics from '../components/Metrics';
import Services from '../components/Services';
import Process from '../components/Process';
import Philosophy from '../components/Philosophy';
import About from '../components/About';
import Products from '../components/Products';
import WhyChooseUs from '../components/WhyChooseUs';
import Advantages from '../components/Advantages';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <Metrics />
      <Advantages />
      <Services />
      <About />
      <Process />
      <Philosophy />
      <Products />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </>
  );
};

export default Home;