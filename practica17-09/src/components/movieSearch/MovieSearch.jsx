import React from 'react';


const MovieSearch = ({ search , setSearch }) => {
return (
<input
type="text"
placeholder="Buscar pelicula..."
value={search}
onChange={e => setSearch(e.target.value)}
/>
);
};


export default MovieSearch;