import React, { useState, useEffect } from 'react';
import { tmdbService } from '../services/tmdb';

const MovieChangesTest: React.FC = () => {
  const [changes, setChanges] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovieChanges = async () => {
      try {
        setLoading(true);
        const movieChanges = await tmdbService.getMovieChanges();
        setChanges(movieChanges);
        setLoading(false);
        console.log('Movie Changes:', movieChanges);
      } catch (err) {
        console.error('Error fetching movie changes:', err);
        setError('Failed to fetch movie changes');
        setLoading(false);
      }
    };

    fetchMovieChanges();
  }, []);

  if (loading) {
    return (
      <div className="text-white p-8">
        <h2 className="text-2xl font-bold mb-4">Movie Changes</h2>
        <p>Loading movie changes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-white p-8">
        <h2 className="text-2xl font-bold mb-4">Movie Changes</h2>
        <p className="text-red-400">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="text-white p-8">
      <h2 className="text-2xl font-bold mb-4">Movie Changes</h2>
      <div className="bg-gray-800 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">API Response:</h3>
        <pre className="text-sm text-gray-300 overflow-x-auto">
          {JSON.stringify(changes, null, 2)}
        </pre>
      </div>
      
      {changes?.changes && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold mb-2">Recent Changes ({changes.changes.length} items)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {changes.changes.slice(0, 6).map((change: any, index: number) => (
              <div key={index} className="bg-gray-800 p-4 rounded-lg">
                <p className="font-semibold">Movie ID: {change.id}</p>
                <p className="text-sm text-gray-400">
                  Changed at: {new Date(change.changed_at).toLocaleString()}
                </p>
                {change.adult !== undefined && (
                  <p className="text-sm">Adult: {change.adult ? 'Yes' : 'No'}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieChangesTest;
