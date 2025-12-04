import React from 'react';
import { STREAMERS } from '../constants';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-text p-4 py-12">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl sm:text-4xl font-pixel text-secondary-400 text-center mb-10 border-b-4 border-primary-500 pb-4">
          Sobre Nosotros
        </h2>

        <div className="bg-primary-900 p-8 rounded-xl shadow-lg border-2 border-primary-700 mb-8">
          <h3 className="text-2xl font-pixel text-accent-400 mb-4">Nuestra Misión</h3>
          <p className="text-text-300 leading-relaxed mb-6">
            Somos un colectivo de streamers apasionados por los videojuegos retro y las sagas que marcaron una era.
            Nuestra misión es revivir la magia de los clásicos, compartir nuestra nostalgia y crear una comunidad vibrante
            donde los amantes de lo retro puedan conectar, discutir y disfrutar de sus juegos favoritos.
          </p>
          <p className="text-text-300 leading-relaxed">
            Desde los gráficos pixelados de la era de los 8 y 16 bits hasta los pioneros 3D de la PS1 y N64,
            exploramos cada rincón de la historia de los videojuegos, celebrando la innovación y la diversión atemporal.
          </p>
        </div>

        <div className="bg-primary-900 p-8 rounded-xl shadow-lg border-2 border-primary-700 mb-8">
          <h3 className="text-2xl font-pixel text-accent-400 mb-4">¿Qué Hacemos?</h3>
          <ul className="list-disc list-inside text-text-300 space-y-3 pl-4">
            <li>
              <span className="font-bold text-secondary-400">Streams en Vivo:</span> Playthroughs completos de juegos icónicos, speedruns de clásicos,
              exploraciones de juegos oscuros y desafíos retro.
            </li>
            <li>
              <span className="font-bold text-secondary-400">Encuestas Interactivas:</span> Tu opinión importa. Participa en encuestas para decidir
              qué juegos jugaremos, qué temas discutiremos y más.
            </li>
            <li>
              <span className="font-bold text-secondary-400">Eventos Especiales:</span> Torneos retro, noches temáticas, colaboraciones
              y celebraciones de aniversarios de juegos.
            </li>
            <li>
              <span className="font-bold text-secondary-400">Comunidad:</span> Un espacio amigable y acogedor para todos los fans de los videojuegos retro,
              donde la nostalgia es el pan de cada día.
            </li>
          </ul>
        </div>

        <div className="bg-primary-900 p-8 rounded-xl shadow-lg border-2 border-primary-700">
          <h3 className="text-2xl font-pixel text-accent-400 mb-4">Nuestros Streamers</h3>
          <p className="text-text-300 leading-relaxed mb-6">
            Conoce al equipo detrás de Retro Streamers. Cada uno aporta su estilo único y amor por los juegos clásicos.
            Puedes ver sus perfiles en la sección <a href="/#streamers" className="text-accent-400 hover:underline">Home</a>.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {STREAMERS.map((streamer) => (
              <div key={streamer.id} className="text-center">
                <img
                  src={streamer.avatar}
                  alt={streamer.name}
                  className="w-20 h-20 rounded-full mx-auto mb-2 border-2 border-secondary-400 object-cover"
                />
                <p className="text-lg font-bold text-secondary-400">{streamer.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;