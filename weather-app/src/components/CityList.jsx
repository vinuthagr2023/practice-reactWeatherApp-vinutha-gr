import weatherData from "../WeatherData";


function CityList ({ onCitySelect }) {
  const cities = Object.keys(weatherData);

    return(

        <div>
            <h2 id="selectCity"> Select City </h2>
            {
                cities.map((city)=>(
                    <button
                    key={city} 
                    onClick={() => onCitySelect(city)}
                    >
                    {city}
                    </button>
                ))
            }

        </div>
    );
}

export default CityList;