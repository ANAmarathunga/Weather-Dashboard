const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');
const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');

// 🔑 OpenWeatherMap API Key
const apiKey = '25fcd96cd264d26e5fbcf8398d7cbb2e'; 

searchBtn.addEventListener('click', () => {
    const city = cityInput.value; 
    
    if (city === '') {
        alert('Please enter a city name!');
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    // Fetching data from OpenWeatherMap API
    fetch(url)
        .then(response => {
            if (!response.ok) {
                if(response.status === 401) {
                    throw new Error('API Key is invalid or not activated yet.');
                } else if(response.status === 404) {
                    throw new Error('City not found. Please check the spelling.');
                } else {
                    throw new Error('Something went wrong!');
                }
            }
            return response.json(); 
        })
        .then(data => {
            // Displaying data on the web page
            cityName.innerText = `${data.name}, ${data.sys.country}`;
            temperature.innerText = `Temperature: ${data.main.temp} °C`;
            description.innerText = `Condition: ${data.weather[0].description}`;
            humidity.innerText = `Humidity: ${data.main.humidity} %`;
            wind.innerText = `Wind Speed: ${data.wind.speed} m/s`;
        })
        .catch(error => {
            alert(error.message);
        });
});