import './App.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendar } from '@fortawesome/free-solid-svg-icons';
import { StarRating } from './StarRating';
import  { useState, useEffect } from 'react';
const apiKey = 'f1d49a00';
function App() {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error , setError] = useState('')
  const [query , setQuery] = useState('')
  const [movieDetails , setMovieDetails] = useState(null);
  const [watched , setWatched] = useState([])
    console.log(watched)
  function handleCloseMovieDetails(){
    setMovieDetails(null)
  }
  function showMovieDetails(id){
    console.log(id)
    setMovieDetails(id)
  }
  useEffect( () => {
    async function fetchMovies() {
      try{
        setIsLoading(true);
        setError(()=>'')
        if(!query.length) return ;
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${apiKey}&s=${query}`,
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
      setMovies([])
      console.log(err)
    }
    finally{
      setIsLoading(false)
    }
  }
  fetchMovies();
  }, [query]);

  return (
    <>
      <NavBar movies={movies} query={query} onHandleQuery = {setQuery}/>
      <Main movies={movies} isLoading={isLoading} error={error} onShowMovieDetails = {showMovieDetails} movieDetails={movieDetails} setWatched={setWatched} watched={watched} handleCloseMovieDetails={handleCloseMovieDetails}/>
    </>
  );
}

function NavBar({ movies , query , onHandleQuery }) {
  return (
    <>
      <nav className='nav'>
        <Logo />
        <SearchBar query = {query} onHandleQuery = {onHandleQuery}/>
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
function SearchBar({query , onHandleQuery}) {
  return (
    <div className='search'>
      <form>
        <input type='search' placeholder='search for a movie...'  value={query} onChange={(e)=>onHandleQuery(e.target.value)}/>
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
function Main({ movies, isLoading , error,onShowMovieDetails , movieDetails , watched,setWatched , handleCloseMovieDetails}) {
  return (
    <div className='main'>
      {error && <ErrorMessage err={error} /> }
      {!error && isLoading &&  <Loader/>}
      {!error && !isLoading && <MoviesList movies={movies} onShowMovieDetails={onShowMovieDetails}/>}
     { movieDetails ? <MovieDetails movieDetails={movieDetails} setWatched={setWatched} handleCloseMovieDetails={handleCloseMovieDetails}/> :  <WatchedMovies movies={movies} watched={watched}/>   }
    </div>
  );
}
function MoviesList({ movies , onShowMovieDetails }) {
  return (
    <div className='movies'>
      <span className='fold'>-</span>
      <ul>
        {movies.map((movie) => (
          <Movie movie={movie} key={movie.imdbID} onShowMovieDetails={onShowMovieDetails}/>
        ))}
      </ul>
    </div>
  );
}
function Movie({ movie , onShowMovieDetails}) {
  return (
    <li onClick={()=>onShowMovieDetails(movie.imdbID)}>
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
function MovieDetails ({movieDetails , setWatched ,handleCloseMovieDetails}){
  const [isLoading , setIsLoading] = useState(false)
  const [movie , setMovie] = useState('');
  const {Actors : actors , Awards:awards , Country:country , Director:director , Genre:genre , Language:language , Plot:plot , Poster:poster  , Released:released , Runtime:runtime , Title:title , Writer:writer , Year:year ,imdbRating:rating } = movie;
  const [starRating , setStarRating] = useState(null);
  function addTowatchedList(id){
    setWatched((items)=>[...items , id])
    handleCloseMovieDetails()
  }
  useEffect(()=>{
    async function getMovie(){
      setIsLoading(true);
      const res = await fetch(`http://www.omdbapi.com/?apikey=${apiKey}&i=${movieDetails}`);
      const data = await res.json()
      setIsLoading(false)
      setMovie(data)
    }
    getMovie()
  } , [movieDetails])
  return isLoading ? <Loader/> : <div>
    <div>
        <div className='movieDetailsHeader'>
          <div className='poster_cover'>
                <img src={poster} alt={poster} className='poster2'/>
          </div>
              <div className='poster_details'>
                <span>title: <span>{title} .</span></span>
                <span> time: <span> {runtime} 🕑 </span></span>
                <span> genre: <span>{genre} 🫆 </span></span> 
                <span>year <span>{year} ®️.</span></span>
                <span> rating: <span>{rating} ⭐</span> </span>
                <span>released: <span>{released} ⏳.</span></span>
                <span>language: <span>{language} 🔖.</span></span>
                <span>country: <span>{country} 🏠.</span></span>
            </div>
        </div>
        <StarRating maxRating={10} size={30} color='yellow' className='starStyles'  onSetMovieRating={setStarRating}/>
        {starRating && <button className='addToWatchedList' onClick={()=>addTowatchedList(movieDetails)}>add to watch lish +</button>}
        <div className='movieContent'>
          <p>actors: <span> {actors}. </span> </p>
          <p> directors: <span> {director}</span></p>
          <p>writer: <span>{writer} </span></p>
          <p>description: <span>{plot} </span></p>
          <p> awards: <span>{awards}</span></p>
        </div>
    </div>
  </div>

}
export default App;
