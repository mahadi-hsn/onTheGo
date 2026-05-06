import { use, useState } from "react";
import Country from "../Country/Country";
import "./countries.css";

const Countries = ({ countryPromise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);

  const handleVisitedCountries = (country) => {
    console.log("Clicked", country);
    const newVisitedCountries = [...visitedCountries, country];
    setVisitedCountries(newVisitedCountries);
  };

  const [visitedFlags, setVisitedFlags] = useState([]);

  const handleVisitedFlags = (countryFlag) => {
    console.log("visited flag clicked", countryFlag);
    const newVisitedFlag = [...visitedFlags, countryFlag];
    setVisitedFlags(newVisitedFlag);
  };
  const countryData = use(countryPromise);
  const countries = countryData.countries;
  return (
    <>
      <h2>Total Countries: {countries.length}</h2>
      <h3>Visited Countries: {visitedCountries.length} </h3>
      <h2>Visited Flags</h2>
      <div className="flag">
        {
        visitedFlags.map((flag , index) => (
          <img key={index} src={flag}></img>
        ))
        }
      </div>
      <div className="countries">
        {countries.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
            handleVisitedFlags={handleVisitedFlags}
          ></Country>
        ))}
      </div>
    </>
  );
};

export default Countries;
