import { useState } from 'react'
import './App.css'
import MovieList from './components/movieList/MovieList'
import MovieSearch from './components/movieSearch/MovieSearch'


function App() {
const [search, setSearch] = useState('');


return (
<>
<MovieList search={search}/>
<MovieSearch search={search} setSearch={setSearch} />
</>
)
}


export default App