import React, { useEffect, useState, useCallback } from 'react';
import HeroSection from '../components/HeroSection';
import StreamerCard from '../components/StreamerCard';
import { STREAMERS } from '../constants';
import { Streamer } from '../types';
import { generateRetroGameFact, ensureApiKeySelected } from '../services/geminiService';

const HomePage: React.FC = () => {
  const [streamers, setStreamers] = useState<Streamer[]>(STREAMERS);
  const [retroFact, setRetroFact] = useState<string>('');
  const [loadingFact, setLoadingFact] = useState<boolean>(false);
  const [apiKeyPrompted, setApiKeyPrompted] = useState(false);

  const fetchRetroFact = useCallback(async () => {
    setLoadingFact(true);
    try {
      if (!apiKeyPrompted) {
        await ensureApiKeySelected();
        setApiKeyPrompted(true);
      }
      const fact = await generateRetroGameFact('Super Mario Bros.'); // Example game for a general fact
      setRetroFact(fact);
    } catch (error) {
      console.error('Failed to fetch retro fact:', error);
      setRetroFact('No se pudo cargar un dato curioso retro en este momento.');
    } finally {
      setLoadingFact(false);
    }
  }, [apiKeyPrompted]);

  useEffect(() => {
    fetchRetroFact();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run once on mount

  return (
    <div className="min-h-screen bg-background text-text">
      <HeroSection />

      <section className="container mx-auto p-4 py-12">
        <h2 className="text-3xl sm:text-4xl font-pixel text-secondary-400 text-center mb-10 border-b-4 border-primary-500 pb-4">
          Nuestros Retro Streamers
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {streamers.map((streamer) => (
            <StreamerCard key={streamer.id} streamer={streamer} />
          ))}
        </div>
      </section>

      <section className="bg-primary-900 p-8 my-12 text-center border-y-4 border-accent-600">
        <h3 className="text-2xl font-pixel text-accent-400 mb-4">
          Dato Curioso Retro del Día
        </h3>
        {loadingFact ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 rounded-full bg-secondary-400 animate-bounce"></div>
            <div className="w-4 h-4 rounded-full bg-primary-400 animate-bounce delay-75"></div>
            <div className="w-4 h-4 rounded-full bg-accent-400 animate-bounce delay-150"></div>
            <p className="text-lg text-text-300 ml-2">Cargando dato...</p>
          </div>
        ) : (
          <p className="text-xl text-text leading-relaxed italic mb-4">
            "{retroFact}"
          </p>
        )}
        <button
          onClick={fetchRetroFact}
          className="bg-primary-600 hover:bg-primary-700 text-white font-pixel py-2 px-6 rounded-lg shadow-md transform hover:scale-105 transition-all duration-300"
          disabled={loadingFact}
        >
          {loadingFact ? '...' : 'Generar otro dato (AI)'}
        </button>
         {!apiKeyPrompted && (
          <p className="text-text-400 text-sm mt-3">
            La generación de datos curiosos por IA requiere una clave API de Gemini. Se le pedirá que la seleccione en el primer uso.
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-accent-400 hover:underline ml-1">
              Más información sobre la facturación.
            </a>
          </p>
        )}
      </section>

      <section className="container mx-auto p-4 py-12 text-center">
        <h2 className="text-3xl sm:text-4xl font-pixel text-secondary-400 mb-6">
          Únete a la Comunidad Retro
        </h2>
        <p className="text-lg text-text-200 leading-relaxed max-w-2xl mx-auto mb-8">
          Síguenos en nuestras redes sociales para no perderte ningún stream, encuesta o evento especial. ¡Forma parte de la mejor comunidad de juegos retro!
        </p>
        <div className="flex justify-center gap-6">
          <a href="https://twitch.tv/pixelpioneer" target="_blank" rel="noopener noreferrer" className="bg-purple-600 hover:bg-purple-700 text-white font-pixel py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300">
            Twitch
          </a>
          <a href="https://youtube.com/retrorabbit" target="_blank" rel="noopener noreferrer" className="bg-red-600 hover:bg-red-700 text-white font-pixel py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300">
            YouTube
          </a>
          <a href="https://twitter.com/pixelpioneer" target="_blank" rel="noopener noreferrer" className="bg-blue-500 hover:bg-blue-600 text-white font-pixel py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300">
            Twitter
          </a>
        </div>
      </section>
    </div>
  );
};

export default HomePage;