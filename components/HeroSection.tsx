import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection: React.FC = () => {
  return (
    <section
      className="relative h-screen bg-cover bg-center flex items-center justify-center text-center p-4"
      style={{ backgroundImage: `url('https://picsum.photos/1920/1080?random=hero-retro-game')` }}
    >
      <div className="absolute inset-0 bg-black opacity-70"></div>
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-pixel text-secondary-400 leading-tight mb-6 animate-typewriter overflow-hidden whitespace-nowrap border-r-4 border-r-text pr-2">
          ¡Bienvenido a Retro Streamers Hub!
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-text mb-8 drop-shadow-lg leading-relaxed">
          Tu destino para la nostalgia de los videojuegos.
          Revive las sagas icónicas y descubre joyas ocultas con tus streamers favoritos.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link
            to="/schedule"
            className="bg-primary-600 hover:bg-primary-700 text-white font-pixel py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 uppercase text-lg"
          >
            Ver Horarios
          </Link>
          <Link
            to="/about"
            className="bg-accent-600 hover:bg-accent-700 text-white font-pixel py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 uppercase text-lg"
          >
            Conócenos
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;