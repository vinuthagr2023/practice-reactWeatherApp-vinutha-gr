import { useEffect, useRef, useState } from "react";
import weatherData from "../WeatherData";

function CityForecast({ city , onBack}) {
    const [forecast, setForecast] = useState(null);
    const [showDetails, setShowDetails] = useState(false);

    const detailsRef = useRef(null);

    useEffect(() => {
        setForecast(null);
        setShowDetails(false);

        const timer = setTimeout(() => {
            if (weatherData[city]) {
                setForecast(weatherData[city]);
            } else {
                 setForecast("not-found");
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [city]);

    const handleViewDetails = () => {
        setShowDetails(true);

        setTimeout(() => {
            detailsRef.current?.scrollIntoView({
                behavior: "smooth",
            });
        }, 0);
    };

    if (!forecast) {
        return <p>Loading...</p>;
    }

    if (forecast === "not-found") {
         return (
         <div>
            <p>Sorry, weather data is not available for {city}.</p>
         </div>
        );
    }

    return (
        <div>
            <h2 id="city">{city}</h2>

            <p id="sum">{forecast.summary}</p>

            <button onClick={handleViewDetails}>
                View Details
            </button>

            {showDetails && (
                <div ref={detailsRef}>
                    <h3>Weather Details</h3>
                    <p id="details">{forecast.details}</p>
                </div>
            )}

            <button onClick={onBack}>
                Back to Cities
            </button>
        </div>
    );
}

export default CityForecast;