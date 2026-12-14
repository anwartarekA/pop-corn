import './App.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendar } from '@fortawesome/free-solid-svg-icons';
import  { useState, useEffect } from 'react';
const apiKey = 'f1d49a00';
function App() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error , setError] = useState('')
  useEffect( () => {
    async function fetchMovies() {
      try{
        setIsLoading(true);
        setError('')
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${apiKey}&s=matrix}`,
        );
        const result = await res.json();
        if(result.Response === 'False')
        {
          throw new Error('movies not found')
        }
        const data = result.Search;
        setMovies(data);
        setIsLoading(false);
    }catch(err){
      if(err instanceof TypeError) 
      {
        setError('disconnected network, check the internet or something went wrong🔥');
      }
      else 
        setError(err.message);
      console.log(err)
    }
    finally{
      setIsLoading(false)
    }
  }
  fetchMovies();
  }, []);

  return (
    <>
      <NavBar movies={movies} />
      <Main movies={movies} isLoading={isLoading} error={error} />
    </>
  );
}

function NavBar({ movies }) {
  return (
    <>
      <nav className='nav'>
        <Logo />
        <SearchBar />
        <Results movies={movies} />
      </nav>
    </>
  );
}
function Logo() {
  return (
    <div className='logo'>
      <span className='imoji'>🍿</span>
      <p className='title'>popcorn</p>
    </div>
  );
}
function SearchBar() {
  return (
    <div className='search'>
      <form>
        <input type='search' placeholder='search for a movie...' />
      </form>
    </div>
  );
}
function Results({ movies }) {
  return (
    <div className='result'>
      <p>found: {movies.length} of movies</p>
    </div>
  );
}
function Main({ movies, isLoading , error }) {
  return (
    <div className='main'>
      {error && <ErrorMessage err={error} /> }
      {!error && isLoading &&  <Loader/>}
      {!error && !isLoading && <MoviesList movies={movies} />}
      <WatchedMovies />
    </div>
  );
}
function MoviesList({ movies }) {
  return (
    <div className='movies'>
      <span className='fold'>-</span>
      <ul>
        {movies.map((movie) => (
          <Movie movie={movie} key={movie.imdbID} />
        ))}
      </ul>
    </div>
  );
}
function Movie({ movie }) {
  return (
    <li>
      <div className='box'>
        <div className='content'>
          <p>{movie.Title}</p>
          <span>

            <FontAwesomeIcon icon={faCalendar} /> {movie.Year}
          </span>
        </div>
        <div>
          <img className='poster' src={movie.Poster} alt='poster' />
        </div>
      </div>
    </li>
  );
}
function WatchedMovies() {
  return <div className='watched'>
    <div className='wathchedMoviesStats'>
      <div>
            <p className='wathchedMoviesStatsHeaders'>movies you watched</p>
            <button className='collapse'>-</button>
      </div>
      <div className='watchedMoviesContent'>
            <span> <span className='hash'>#</span> x movies</span>
            <span>⭐ 0.0</span>
            <span>🌟 0.0</span>
            <span>⏳ 0 min</span>
      </div>

    </div>
  </div>;
}
function ErrorMessage({err})
{
  return <div className='loading'>
    <p className='error'> {err}</p>
  </div>
}
function Loader (){
  return     <p className='loading'>
          <span>loading....</span>
        </p>
}
export default App;
