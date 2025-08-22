import React, { Component } from 'react';
import './css/Page1.css'; // make sure this path is correct
import axios from 'axios';

export default class Page1 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      city: '',
      weather: null
    };
  }

  handleChange = (e) => {
    this.setState({ city: e.target.value });
  };

  getWeather = () => {
    const apiKey = '22569b52eea2b0e6c43d42fb21db7313';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${this.state.city}&appid=${apiKey}&units=metric`; // ✅ FIXED: template string

    axios.get(url)
      .then((res) => {
        this.setState({ weather: res.data });
      })
      .catch((err) => {
        alert("Error fetching weather. Please check the city name.");
        console.error(err);
      });
  };

  render() {
    return (
      <div className="center-wrapper">
        <div className="page-layout">
          {/* Left card for input */}
          <div className="card input-card">
            <h2>Enter City</h2>
            <input
              type="text"
              placeholder="Enter city"
              onChange={this.handleChange}
            />
            <button onClick={this.getWeather}>Get Weather</button>
          </div>

          {/* Right card for output */}
          <div className="card output-card">
            <h2>Weather Info</h2>
            {this.state.weather ? (
              <div>
                <h3>{this.state.weather.name}</h3>
                <p>Temperature: {this.state.weather.main.temp}°C</p>
                <p>{this.state.weather.weather[0].description}</p>
              </div>
            ) : (
              <p>No data available</p>
            )}
          </div>
        </div>
      </div>
    );
  }
}
