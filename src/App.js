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
  const [watched , setWatched] = useState([]);
  
  function handleCloseMovieDetails(){
    setMovieDetails(null)
  }
  function showMovieDetails(movieId){
    setMovieDetails( id=>id === movieId ? null : movieId)
  }
  
  useEffect( () => {
    const controller = new AbortController();
    if(query.length ===0) setMovies([])
    async function fetchMovies() {
      try{
        setIsLoading(true);
        setError(()=>'')
        if(!query.length) return ;
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${apiKey}&s=${query}`,
          {signal:controller.signal}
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
      if(err.name === 'AbortError')
      {
        return;
      }
      else 
        setError(err.message);
      setMovies([])
    }
    finally{
      setIsLoading(false)
    }
  }
  fetchMovies();
  return function(){
    controller.abort()
  }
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
function Main({ movies, isLoading , error,onShowMovieDetails , movieDetails , watched,setWatched , handleCloseMovieDetails , handleYourRating}) {
  return (
    <div className='main'>
      {error && <ErrorMessage err={error} /> }
      {!error && isLoading &&  <Loader/>}
      {!error && !isLoading && <MoviesList movies={movies} onShowMovieDetails={onShowMovieDetails}/>}
     { movieDetails ? <MovieDetails movieDetails={movieDetails} setWatched={setWatched} watched={watched} handleCloseMovieDetails={handleCloseMovieDetails} handleYourRating={handleYourRating}/> : <WatchedMovies movies={movies} watched={watched} setWatched={setWatched}/>}
    </div>
  );
}
function MoviesList({ movies , onShowMovieDetails   }) {
  const [fold , setFold] = useState(false);

  function hanldeFold(){
    setFold(fold => !fold)
  }
  return (
    <div className='movies'>
      <span className='fold' onClick={hanldeFold}>{fold ? '-':'+'}</span>
     {fold && <ul>
        {movies.map((movie) => (
          <Movie movie={movie} key={movie.imdbID} onShowMovieDetails={onShowMovieDetails}/>
        ))}
      </ul> }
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
function WatchedMovies({ watched , handleCloseMovieDetails , setWatched }) {
  const ratings = watched?.map(movie=> movie.rating)?.reduce((acc , currect)=>acc + currect , 0);
  let averageRatings ;
  if(ratings === 0 && watched.length === 0 ) averageRatings = 0;
  else {
    averageRatings = ratings / watched.length;
  }
  const runtime = watched?.map(movie=>movie.Runtime.split(' ')[0])?.reduce((acc , currect)=> Number(acc)+Number(currect) , 0);
  const imdbRating = watched?.map(movie=>movie.imdbRating)?.reduce((acc , currect)=> Number(acc)+Number(currect) , 0)
  const [fold , setFold] = useState(false);
   function handelFold(){
    setFold(fold=> !fold);
  }
  return <div className='watched'>
    <div className='wathchedMoviesStats'>
      <div>
            <p className='wathchedMoviesStatsHeaders'>movies you watched</p>
      </div>
      <div className='watchedMoviesContent'>
            <span>  {watched.length} movies <span className='hash'>#</span></span>
            <span>avgRating: {averageRatings.toFixed(2) ? averageRatings.toFixed(2) : 0} ⭐</span>
            <span>imdbRating: {imdbRating.toFixed(2)} 🌟</span>
            <span>avgRuntime: {runtime.toFixed(2)} min ⏳</span>
            <button className='collapse' onClick={handelFold}>{fold ? '-' : '+'}</button>
      </div>
    </div>
    {fold &&     <ul>
      {watched.map(movie=> <WatchedMovie movie={movie}  key={movie.imdbID} handleCloseMovieDetails={handleCloseMovieDetails} watched={watched}  setWatched={setWatched}/>)}
    </ul>}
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
function MovieDetails ({movieDetails , setWatched ,handleCloseMovieDetails,watched }){
  const [isLoading , setIsLoading] = useState(false)
  const [movie , setMovie] = useState('');
  const {Actors : actors , Awards:awards , Country:country , Director:director , Genre:genre , Language:language , Plot:plot , Poster:poster  , Released:released , Runtime:runtime , Title:title , Writer:writer , Year:year ,imdbRating:rating  } = movie;
  const [starRating , setStarRating] = useState(null);
  const finalMovie = {...movie , rating :starRating};
  const checked = watched.map(movie=>movie.imdbID)?.includes(movie.imdbID);
  const myRating = watched.filter(items=> items.imdbID === movie.imdbID)[0]?.rating;
  function addTowatchedList(){
    setWatched((items)=> items.map(movie=>movie.imdbID)?.includes(finalMovie.imdbID)? [...items]:[...items , finalMovie])
    handleCloseMovieDetails();
  }
 useEffect(function(){
    function handleEscape(e){
      if(e.code === 'Escape')
      {
        handleCloseMovieDetails();
      }
    }
    document.addEventListener('keydown' , handleEscape)   
    return function(){
      document.removeEventListener('keydown',handleEscape)
    }
  },[handleCloseMovieDetails]);
  useEffect(function(){
    document.title = title ? 'movie | ' + title : 'usepopcorn';
    return function(){
      document.title = 'usepopcorn';
    }
  },[title])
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
  return isLoading ? <Loader/> : <div className='details'>
    <div>
        <div className='movieDetailsHeader'>
          <div className='poster_cover'>
                <img src={poster} alt={poster} className='poster2'/>
                <button className='leftArrow' onClick={handleCloseMovieDetails}>&larr;</button>
          </div>
              <div className='poster_details'>
                <span>title: <span>{title} .</span></span>
                <span> time: <span> {runtime} 🕑. </span></span>
                <span> genre: <span>{genre} 🫆. </span></span> 
                <span>year <span>{year} ®️.</span></span>
                <span> rating: <span>{rating} ⭐.</span> </span>
                <span>released: <span>{released} ⏳.</span></span>
                <span>language: <span>{language} 🔖.</span></span>
                <span>country: <span>{country} 🏠.</span></span>
            </div>
        </div>
       {checked ? <p className='myRating'>movie rated before <span>{myRating} </span>⭐</p> :
        <>
        <StarRating maxRating={10} size={30} color='yellow' className='starStyles'  onSetMovieRating={setStarRating}/>
        {starRating && <button className='addToWatchedList' onClick={addTowatchedList}>add to watched list +</button>}
        </>
      }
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
function WatchedMovie({movie ,setWatched }){
  const {Year:year , Runtime:runtime ,  Poster:poster , Ratings:ratings , Title:title , rating} = movie
  const maxRating = ratings[0].Value.split('/')[1];
  function handleRemove (id){
    setWatched(movies=> movies.filter(item=> item.imdbID !==movie.imdbID))
  }
  return <li className='afterWatched'>
    <div className='cover'>
      <img src={poster} alt={poster}/>
    </div>
    <div className='statistics'>
    <div className='first'>
      <p>title: {title} 🔥</p>
      <p>year: {year} ®️</p>
    </div>
    <div className='second'>
      <p>runtime: {runtime} ⏳</p>
      <p>rating: {rating } / {maxRating} ⭐</p>
    </div>
    <button className='close' onClick={()=>handleRemove(movie.imdbID)}>x</button>
    </div>
  </li>
}
export default App;
