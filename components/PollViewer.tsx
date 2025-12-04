import React, { useState, useEffect, useCallback } from 'react';
import { Poll } from '../types';
import { POLLS } from '../constants';
import { generatePollQuestion, ensureApiKeySelected } from '../services/geminiService';

interface PollViewerProps {
  initialPolls?: Poll[];
}

const PollViewer: React.FC<PollViewerProps> = ({ initialPolls = POLLS }) => {
  const [polls, setPolls] = useState<Poll[]>(initialPolls);
  const [apiKeyPrompted, setApiKeyPrompted] = useState(false);
  const [newPollTopic, setNewPollTopic] = useState('');
  const [newPollLoading, setNewPollLoading] = useState(false);
  const [newPollError, setNewPollError] = useState('');

  const handleVote = (pollId: string, optionId: string) => {
    setPolls((prevPolls) =>
      prevPolls.map((poll) => {
        if (poll.id === pollId) {
          const updatedOptions = poll.options.map((option) =>
            option.id === optionId ? { ...option, votes: option.votes + 1 } : option,
          );
          const newTotalVotes = poll.totalVotes + 1;
          return { ...poll, options: updatedOptions, totalVotes: newTotalVotes };
        }
        return poll;
      }),
    );
  };

  const createNewPoll = useCallback(async () => {
    if (!newPollTopic.trim()) {
      setNewPollError('El tema para la encuesta no puede estar vacío.');
      return;
    }

    setNewPollLoading(true);
    setNewPollError('');
    try {
      if (!apiKeyPrompted) {
        await ensureApiKeySelected();
        setApiKeyPrompted(true);
      }
      const question = await generatePollQuestion(newPollTopic);
      const newPoll: Poll = {
        id: `poll${polls.length + 1}`,
        question,
        options: [
          { id: 'newopt1', text: 'Option A', votes: 0 },
          { id: 'newopt2', text: 'Option B', votes: 0 },
        ],
        isActive: true,
        totalVotes: 0,
      };
      setPolls((prevPolls) => [...prevPolls, newPoll]);
      setNewPollTopic('');
    } catch (error) {
      console.error('Error creating new poll:', error);
      setNewPollError('Fallo al crear la nueva encuesta. Por favor, inténtalo de nuevo.');
    } finally {
      setNewPollLoading(false);
    }
  }, [newPollTopic, apiKeyPrompted, polls.length]);

  return (
    <section className="container mx-auto p-4 py-8 md:py-12">
      <h2 className="text-3xl sm:text-4xl font-pixel text-secondary-400 text-center mb-10 border-b-4 border-primary-500 pb-4">
        Encuestas Retro
      </h2>

      <div className="bg-primary-900 p-6 rounded-xl shadow-lg border-2 border-primary-700 mb-10">
        <h3 className="text-2xl font-pixel text-accent-400 mb-4">Generar Nueva Encuesta (AI)</h3>
        <p className="text-text-300 mb-4">¿Quieres una encuesta sobre un tema específico de juegos retro? ¡La IA la generará por ti!</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder="Introduce un tema (ej: 'plataformas 8-bit', 'villanos de RPG')"
            className="flex-grow p-3 rounded-md bg-primary-800 border-2 border-primary-600 text-text placeholder-text-400 focus:outline-none focus:border-secondary-400 transition-colors duration-200"
            value={newPollTopic}
            onChange={(e) => setNewPollTopic(e.target.value)}
            disabled={newPollLoading}
          />
          <button
            onClick={createNewPoll}
            className="bg-accent-600 hover:bg-accent-700 text-white font-pixel py-3 px-6 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300"
            disabled={newPollLoading}
          >
            {newPollLoading ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generando...
              </span>
            ) : (
              'Generar Encuesta'
            )}
          </button>
        </div>
        {newPollError && <p className="text-red-500 text-sm mt-3">{newPollError}</p>}
        {!apiKeyPrompted && (
          <p className="text-text-400 text-sm mt-3">
            La generación de encuestas por IA requiere una clave API de Gemini. Se le pedirá que la seleccione en el primer uso.
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-accent-400 hover:underline ml-1">
              Más información sobre la facturación.
            </a>
          </p>
        )}
      </div>

      {polls.length === 0 ? (
        <p className="text-center text-xl text-text-300">No hay encuestas activas en este momento. ¡Crea una!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {polls.map((poll) => (
            <div key={poll.id} className="bg-primary-800 p-6 rounded-lg shadow-lg border-2 border-primary-600">
              <h3 className="text-xl font-pixel text-secondary-400 mb-4">{poll.question}</h3>
              {poll.isActive ? (
                <div className="space-y-3">
                  {poll.options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleVote(poll.id, option.id)}
                      className="w-full bg-primary-700 hover:bg-primary-600 text-text py-2 px-4 rounded-md flex justify-between items-center transition-colors duration-200 border border-primary-500"
                    >
                      <span>{option.text}</span>
                      <span className="bg-primary-900 text-accent-400 px-3 py-1 rounded-full text-sm font-bold">
                        {option.votes}
                      </span>
                    </button>
                  ))}
                  <p className="text-right text-sm text-text-400 mt-4">
                    Total de votos: <span className="font-bold">{poll.totalVotes}</span>
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {poll.options.map((option) => {
                    const percentage = poll.totalVotes > 0 ? (option.votes / poll.totalVotes) * 100 : 0;
                    return (
                      <div key={option.id} className="relative bg-primary-700 rounded-md h-10 overflow-hidden">
                        <div
                          className="absolute h-full bg-accent-600 transition-all duration-500 ease-out"
                          style={{ width: `${percentage}%` }}
                        ></div>
                        <div className="relative flex justify-between items-center h-full px-4 text-text font-bold">
                          <span>{option.text}</span>
                          <span>{percentage.toFixed(1)}% ({option.votes})</span>
                        </div>
                      </div>
                    );
                  })}
                  <p className="text-right text-sm text-text-400 mt-4">
                    Total de votos: <span className="font-bold">{poll.totalVotes}</span>
                  </p>
                  <p className="text-center text-red-400 text-sm mt-4 font-pixel">Encuesta finalizada</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default PollViewer;