import React, { useState, useEffect, useCallback } from 'react';
import { ScheduleEntry, Streamer } from '../types';
import { SCHEDULE, STREAMERS } from '../constants';
import { generateStreamDescription } from '../services/geminiService';

interface ScheduleViewerProps {
  initialSchedule?: ScheduleEntry[];
  initialStreamers?: Streamer[];
}

const ScheduleViewer: React.FC<ScheduleViewerProps> = ({
  initialSchedule = SCHEDULE,
  initialStreamers = STREAMERS,
}) => {
  const [schedule, setSchedule] = useState<ScheduleEntry[]>(initialSchedule);
  const [streamerMap, setStreamerMap] = useState<Map<string, Streamer>>(new Map());
  const [generatedDescriptions, setGeneratedDescriptions] = useState<Map<string, string>>(new Map());
  const [loadingDescriptions, setLoadingDescriptions] = useState<Set<string>>(new Set());

  useEffect(() => {
    const map = new Map<string, Streamer>();
    initialStreamers.forEach((s) => map.set(s.id, s));
    setStreamerMap(map);
  }, [initialStreamers]);

  const fetchDescription = useCallback(async (entry: ScheduleEntry) => {
    if (generatedDescriptions.has(entry.id) || loadingDescriptions.has(entry.id)) {
      return;
    }

    setLoadingDescriptions((prev) => new Set(prev).add(entry.id));
    try {
      const streamer = streamerMap.get(entry.streamerId);
      if (streamer) {
        const description = await generateStreamDescription(entry.game, streamer.name);
        setGeneratedDescriptions((prev) => new Map(prev).set(entry.id, description));
      }
    } catch (error) {
      console.error(`Failed to generate description for ${entry.id}:`, error);
      setGeneratedDescriptions((prev) => new Map(prev).set(entry.id, 'Failed to load description.'));
    } finally {
      setLoadingDescriptions((prev) => {
        const newSet = new Set(prev);
        newSet.delete(entry.id);
        return newSet;
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [streamerMap, generatedDescriptions, loadingDescriptions]); // Include all dependencies.

  // Group schedule entries by date
  const groupedSchedule = schedule.reduce(
    (acc, entry) => {
      const date = entry.date;
      if (!acc[date]) {
        acc[date] = [];
      }
      acc[date].push(entry);
      return acc;
    },
    {} as Record<string, ScheduleEntry[]>,
  );

  const sortedDates = Object.keys(groupedSchedule).sort();

  return (
    <section className="container mx-auto p-4 py-8 md:py-12">
      <h2 className="text-3xl sm:text-4xl font-pixel text-secondary-400 text-center mb-10 border-b-4 border-primary-500 pb-4">
        Próximos Streams
      </h2>

      {sortedDates.length === 0 ? (
        <p className="text-center text-xl text-text-300">No hay streams programados en este momento. ¡Vuelve pronto!</p>
      ) : (
        <div className="space-y-12">
          {sortedDates.map((date) => (
            <div key={date} className="bg-primary-900 p-6 rounded-xl shadow-lg border-2 border-primary-700">
              <h3 className="text-2xl font-pixel text-accent-400 mb-6 flex items-center gap-3">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                </svg>
                {new Date(date).toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {groupedSchedule[date].map((entry) => {
                  const streamer = streamerMap.get(entry.streamerId);
                  const displayDescription = generatedDescriptions.get(entry.id) || entry.description;
                  const isLoading = loadingDescriptions.has(entry.id);

                  return (
                    <div key={entry.id} className="bg-primary-800 p-5 rounded-lg shadow-md border border-primary-600 flex flex-col justify-between transform hover:scale-102 transition-all duration-300">
                      <div>
                        <img
                          src={entry.image}
                          alt={entry.game}
                          className="w-full h-40 object-cover rounded-md mb-4 border-2 border-secondary-400"
                        />
                        <p className="text-sm text-accent-300 mb-1">{entry.platform}</p>
                        <h4 className="text-xl font-pixel text-secondary-400 mb-2">{entry.title}</h4>
                        <p className="text-text-200 text-base mb-3">{entry.game}</p>
                        <p className="text-text-400 text-sm mb-4">{entry.time} CEST</p>
                        {isLoading ? (
                          <div className="flex items-center justify-center space-x-2 mb-4">
                            <div className="w-4 h-4 rounded-full bg-secondary-400 animate-bounce"></div>
                            <div className="w-4 h-4 rounded-full bg-primary-400 animate-bounce delay-75"></div>
                            <div className="w-4 h-4 rounded-full bg-accent-400 animate-bounce delay-150"></div>
                            <p className="text-sm text-text-300 ml-2">Generando descripción...</p>
                          </div>
                        ) : (
                          <p className="text-text-300 text-sm mb-4">{displayDescription}</p>
                        )}
                      </div>
                      <div className="flex items-center mt-auto pt-4 border-t border-primary-700">
                        {streamer && (
                          <>
                            <img
                              src={streamer.avatar}
                              alt={streamer.name}
                              className="w-10 h-10 rounded-full border-2 border-primary-400 mr-3 object-cover"
                            />
                            <a href={streamer.twitchUrl} target="_blank" rel="noopener noreferrer" className="text-primary-300 hover:text-secondary-400 font-bold">
                              {streamer.name}
                            </a>
                          </>
                        )}
                        <button
                          onClick={() => fetchDescription(entry)}
                          className="ml-auto px-3 py-1 bg-accent-600 hover:bg-accent-700 text-white text-xs rounded-md shadow-sm transition-colors duration-200"
                          disabled={isLoading}
                        >
                          {isLoading ? '...' : 'Generar Descripción AI'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ScheduleViewer;