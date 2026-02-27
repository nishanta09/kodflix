# TMDB API Usage Guide

## Movie Changes Endpoint

### Endpoint URL
```
https://api.themoviedb.org/3/movie/changes
```

### How to Fetch This Data

#### 1. Direct HTTP Request
```bash
curl "https://api.themoviedb.org/3/movie/changes?api_key=YOUR_ACTUAL_API_KEY"
```

#### 2. Using the React Service (Already Implemented)
```typescript
import { tmdbService } from './services/tmdb';

// Fetch movie changes
const movieChanges = await tmdbService.getMovieChanges();
console.log(movieChanges);
```

#### 3. Using Axios Directly
```typescript
import axios from 'axios';

const fetchMovieChanges = async () => {
  try {
    const response = await axios.get('https://api.themoviedb.org/3/movie/changes', {
      params: {
        api_key: 'YOUR_ACTUAL_API_KEY',
        language: 'en-US'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movie changes:', error);
  }
};
```

### Expected Response Structure
```json
{
  "changes": [
    {
      "id": 12345,
      "adult": false,
      "changed_at": "2024-01-15 12:34:56 UTC"
    }
  ],
  "total_results": 100,
  "total_pages": 5,
  "page": 1
}
```

### Response Parameters
- `changes`: Array of changed movie objects
- `id`: TMDB movie ID
- `adult`: Boolean indicating if it's an adult movie
- `changed_at`: Timestamp when the movie was last changed
- `total_results`: Total number of changes
- `total_pages`: Total pages available
- `page`: Current page number

### Optional Parameters
- `page`: Page number to retrieve (default: 1)
- `start_date`: Filter changes from this date (YYYY-MM-DD format)
- `end_date`: Filter changes until this date (YYYY-MM-DD format)

Example with parameters:
```typescript
const response = await tmdbApi.get('/movie/changes', {
  params: {
    page: 2,
    start_date: '2024-01-01',
    end_date: '2024-01-31'
  }
});
```

### Setup Required

1. **Get TMDB API Key**:
   - Go to [TMDB Website](https://www.themoviedb.org/)
   - Create an account
   - Request an API key from your account settings

2. **Update API Key**:
   - Open `src/services/tmdb.ts`
   - Replace `YOUR_TMDB_API_KEY` with your actual API key

```typescript
const TMDB_API_KEY = 'your_actual_api_key_here'; // Replace this!
```

### Testing in the App

The Netflix clone app now includes a `MovieChangesTest` component that:
- Fetches data from the movie changes endpoint
- Displays the raw API response
- Shows recent changes in a formatted view

To see it in action:
1. Set your TMDB API key in `src/services/tmdb.ts`
2. Run `npm start`
3. Scroll to the bottom of the page to see the "Movie Changes" section

### Common Use Cases

- **Sync local database**: Keep your local movie database updated with TMDB changes
- **Monitor updates**: Track when movies are added or modified
- **Content freshness**: Ensure your app shows the latest movie information
- **Change tracking**: Implement change logs or update notifications
