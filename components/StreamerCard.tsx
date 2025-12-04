import React from 'react';
import { Streamer } from '../types';

interface StreamerCardProps {
  streamer: Streamer;
}

const StreamerCard: React.FC<StreamerCardProps> = ({ streamer }) => {
  return (
    <div className="bg-primary-800 p-6 rounded-lg shadow-lg flex flex-col items-center border-2 border-primary-600 transform hover:scale-105 transition-all duration-300">
      <img
        src={streamer.avatar}
        alt={`${streamer.name}'s avatar`}
        className="w-24 h-24 rounded-full border-4 border-secondary-400 object-cover mb-4 grayscale hover:grayscale-0 transition-all duration-300"
      />
      <h3 className="text-xl font-pixel text-secondary-400 mb-2">{streamer.name}</h3>
      <p className="text-center text-sm text-text-300 mb-4 h-20 overflow-hidden">{streamer.bio}</p>
      <div className="flex gap-3">
        <a href={streamer.twitchUrl} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-600 transform hover:scale-125 transition-transform duration-200">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M11.571 6.023h4.948v1.897h-4.948zM11.571 9.771h4.948v1.897h-4.948zM16.92 0L9.006 4.398v1.27h-2.126V24h5.275v-4.102h3.292L22.25 12.083V0H16.92zM15.448 16.983H12.6v2.417h-1.897v-2.417H8.538V6.023h1.897V4.398L16.92 0h1.897v12.083l-3.37 4.9z"/>
          </svg>
        </a>
        {streamer.youtubeUrl && (
          <a href={streamer.youtubeUrl} target="_blank" rel="noopener noreferrer" className="text-red-500 hover:text-red-700 transform hover:scale-125 transition-transform duration-200">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.95C18.67 4 12 4 12 4s-6.67 0-8.59.47a2.78 2.78 0 00-1.95 1.95A29.74 29.74 0 002 12a29.74 29.74 0 00.46 5.58a2.78 2.78 0 001.95 1.95c1.92.47 8.59.47 8.59.47s6.67 0 8.59-.47a2.78 2.78 0 001.95-1.95A29.74 29.74 0 0022 12a29.74 29.74 0 00.54-5.58zM9.75 15.35V8.65L15.42 12l-5.67 3.35z"/>
            </svg>
          </a>
        )}
        {streamer.twitterUrl && (
          <a href={streamer.twitterUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-600 transform hover:scale-125 transition-transform duration-200">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.9 4.2a6.85 6.85 0 01-1.99.54A3.42 3.42 0 0019 2.5a6.85 6.85 0 01-2.19.84A3.42 3.42 0 0012.86 1c-1.9 0-3.42 1.52-3.42 3.42 0 .27.03.53.08.78A9.72 9.72 0 012.56 1.7a3.42 3.42 0 001.06 4.56c-.84 0-1.63-.26-2.32-.64v.04c0 1.63 1.16 3 2.7 3.3l-.64.17c-.55.15-1.13.18-1.73.08a3.42 3.42 0 003.2 2.37A6.84 6.84 0 013 18.2a9.7 9.7 0 01-3-1.6c1.68.96 3.68 1.52 5.86 1.52 7.02 0 10.86-5.8 10.86-10.86V6.1c.75-.54 1.39-1.2 1.9-1.98z"/>
            </svg>
          </a>
        )}
      </div>
    </div>
  );
};

export default StreamerCard;