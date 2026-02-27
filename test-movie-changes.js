// Test script to fetch movie changes from TMDB API
const axios = require('axios');

const TMDB_API_KEY = 'eb33f58d10ba9797fef3479b631f0aaa';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
    language: 'en-US',
  },
});

async function fetchMovieChanges() {
  try {
    console.log('Fetching movie changes from TMDB...');
    const response = await tmdbApi.get('/movie/changes');
    
    console.log('\n=== SUCCESS ===');
    console.log('Status:', response.status);
    console.log('Total Results:', response.data.results?.length || 0);
    
    if (response.data.results && response.data.results.length > 0) {
      console.log('\nFirst 5 movie changes:');
      response.data.results.slice(0, 5).forEach((change, index) => {
        console.log(`${index + 1}. Movie ID: ${change.id}, Adult: ${change.adult}`);
      });
    }
    
    console.log('\nFull response data:');
    console.log(JSON.stringify(response.data, null, 2));
    
  } catch (error) {
    console.error('Error fetching movie changes:', error.response?.data || error.message);
  }
}

fetchMovieChanges();
