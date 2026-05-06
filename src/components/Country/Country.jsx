import  { useState } from "react";
import "./country.css";

const Country = ({ country , handleVisitedCountries , handleVisitedFlags }) => {
  const [visited, setVisited] = useState(false);
  // console.log(country);

  const handleClick = () => {
    // if(visited){
    //     setVisited(false)
    // }
    // else{
    //     setVisited(true)
    // }
    // visited ? setVisited(false) : setVisited(true);
    setVisited(!visited)
    handleVisitedCountries(country)
  };
  return (
    <div className={`country ${visited && 'visited'}` }>
      <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
      <h2>Name: {country.name.common} </h2>
      <h3>Capital: {country.capital.capital[0]}</h3>
      <h3>Population: {country.population.population} </h3>
      {country.population.population > 3000000 ? (
        <h2>Big Country</h2>
      ) : (
        <h2>Small Country</h2>
      )}
      <button className="btn" onClick={handleClick}>
        {visited ? "Visited" : "Not visited"}
      </button>
      <button className="btn" onClick={() =>{handleVisitedFlags(country.flags.flags.png)}}>Add Flag</button>
    </div>
  );
};

export default Country;
