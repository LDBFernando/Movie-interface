import React, { use } from 'react'
import MovieCard from '../components/MovieCard'
import { useState, useEffect } from 'react'
import { searchMovies, getPopularMovies } from '../services/api'
import '../css/Home.css'

const Home = () => {

    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try{
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            }catch(err){
                console.log(err);
                setError("Fail to load movies...");
            }
            finally {
                setLoading(false);
            }
        }
        loadPopularMovies();
    }, [])

    /*[
        {id: 1, title:"John Wick", released_date:"2020" },
        {id: 2, title:"YOU", released_date:"2024" },
        {id: 3, title:"Avengers", released_date:"2010" },
        {id: 4, title:"Fast and the Furious", released_date:"2019" }

    ]
        */

    const handleSearch = async (e) =>{
        e.preventDefault();
        if (!searchQuery.trim()) return;
        if (loading) return;

        setLoading(true);

        try{
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            setError(null);
        }catch(err){
            console.log(err);
            setError("Fail to load movies...");
        }finally{
            setLoading(false);
        }
         
    }

  return (
    <div className='Home'>
        <form onSubmit={handleSearch} className='search-form'>
            <input 
            type='text' 
            placeholder='Search movies' 
            className='search-input' 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}>
            </input>
            <button type='submit' className='search-button'> Search </button>
        </form>

        {error && <div className='error-message'>{error}</div>}
        {loading ? (
            <div className='loading'>Loading...</div>) : 
                (
                <div className='movies-grid'>
                {movies.map(m => (<MovieCard movie={m} key={m.id} />))}
                </div>
    )}

        
    </div>
  )
}

export default Home