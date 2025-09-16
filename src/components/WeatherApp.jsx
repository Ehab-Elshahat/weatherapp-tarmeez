/** @format */

import React, { useEffect, useState } from "react";
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  CircularProgress, // spinner
} from "@mui/material";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import CloudIcon from "@mui/icons-material/Cloud";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import OpacityIcon from "@mui/icons-material/Opacity";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";

const API_KEY = `9217a7b90dc1639bc70063327cb4c74c`;

function WeatherApp() {
  const [inputCity, setInputCity] = useState("");
  const [currentCity, setCurrentCity] = useState("" || "Cairo");
  const [temp, setTemp] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [maxTemp, setMaxTemp] = useState(null);
  const [minTemp, setMinTemp] = useState(null);
  const [weatherStatus, setWeatherStatus] = useState("");
  const [error, setError] = useState(null); // 🟢 حالة جديدة للخطأ

  const handleSearchClick = () => {
    if (inputCity.trim()) {
      setCurrentCity(inputCity);
      setInputCity("");
    }
  };

  const getWeatherIcon = (weatherStatus) => {
    switch (weatherStatus.toLowerCase()) {
      case "clear":
        return <WbSunnyIcon sx={{ fontSize: 100, color: "orange" }} />;
      case "clouds":
        return <CloudIcon sx={{ fontSize: 100, color: "grey" }} />;
      case "rain":
      case "drizzle":
        return <OpacityIcon sx={{ fontSize: 100, color: "blue" }} />;
      case "snow":
        return <AcUnitIcon sx={{ fontSize: 100, color: "lightblue" }} />;
      case "thunderstorm":
        return <ThunderstormIcon sx={{ fontSize: 100, color: "darkgrey" }} />;
      default:
        return <WbSunnyIcon sx={{ fontSize: 100, color: "orange" }} />;
    }
  };

  useEffect(() => {
    if (!currentCity) return;

    setIsLoading(true);
    setError(null);

    const controller = new AbortController();

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${currentCity}&appid=${API_KEY}&units=metric&lang=ar`,
        { signal: controller.signal }
      )
      .then(function (response) {
        setTemp(Math.round(response.data.main.temp));
        setMaxTemp(Math.round(response.data.main.temp_max));
        setMinTemp(Math.round(response.data.main.temp_min));
        setWeatherStatus(response.data.weather[0].main);
        console.log(response.data);
      })
      .catch(function (error) {
        console.log(error);
        setError("City not found or something went wrong ⚠️");
      })
      .finally(() => {
        setIsLoading(false);
      });
    // Cleanup
    // return ()=>{
    //   controller.abort();
    // }
  }, [currentCity]);

  return (
    <Container
      maxWidth="sm"
      sx={{
        mt: 5,
        p: 2,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Card
        sx={{
          borderRadius: 4,
          boxShadow: 6,
          width: "100%",
          background: "linear-gradient(135deg, #e0f7fa, #fff)",
        }}
      >
        <CardContent sx={{ mt: 2, p: 4 }}>
          {/* Search Section */}
          <Box
            alignItems="center"
            mb={4}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
              width: "100%",
              maxWidth: 500,
              mx: "auto",
            }}
            component="form"
            onSubmit={(e) => e.preventDefault()}
          >
            <TextField
              label="City name"
              variant="outlined"
              fullWidth
              sx={{
                
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                },
                fontSize: { xs: "0.8rem", sm: "1rem" },
              }}
              value={inputCity}
              onChange={(e) => setInputCity(e.target.value)}
            />
            <Button
              variant="contained"
              startIcon={<SearchIcon />}
              disabled={!inputCity.trim()}
              sx={{
                height: "56px",
                width: "130px",
                borderRadius: "12px",
                background: "linear-gradient(45deg, #2196f3, #21cbf3)",
                boxShadow: 3,
                fontSize: { xs: "0.7rem", sm: "0.9rem", md: "1rem" },
                padding: { xs: "6px", sm: "8px 16px" },
                width: { xs: "100%", sm: "auto" },
              }}
              onClick={handleSearchClick}
            >
              Search
            </Button>
          </Box>

          {/* Weather Section */}
          {isLoading ? (
            <Box
              textAlign="center"
              padding={8}
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <CircularProgress size={70} thickness={4} />
            </Box>
          ) : error ? (
            <Box textAlign="center" padding={6}>
              <Typography
                variant="h6"
                color="error"
                fontWeight="bold"
                sx={{ fontStyle: "italic" }}
              >
                {error}
              </Typography>
            </Box>
          ) : (
            <Box sx={{ textAlign: "center" }}>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                mb={3}
              >
                <LocationOnIcon
                  sx={{ mr: 1, mb: 1, color: "#555", fontSize: "30px" }}
                />
                <Typography
                  variant="h4"
                  component="h1"
                  gutterBottom
                  textTransform="capitalize"
                  fontWeight="bold"
                >
                  {currentCity}
                </Typography>
              </Box>

              <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                mb={3}
              >
                {getWeatherIcon(weatherStatus)}
                <Typography variant="h2" marginLeft={2} fontWeight="bold">
                  {temp}°C
                </Typography>
              </Box>

              <Box mb={2}>
                <Typography
                  variant="h6"
                  sx={{ fontStyle: "italic", color: "#333" }}
                >
                  Weather: {weatherStatus}
                </Typography>
              </Box>

              <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                gap={4}
              >
                <Typography
                  variant="h6"
                  sx={{ color: "#0288d1", fontWeight: "bold" }}
                >
                  Min: {minTemp}°C
                </Typography>
                <Typography
                  variant="h6"
                  sx={{ color: "#d32f2f", fontWeight: "bold" }}
                >
                  Max: {maxTemp}°C
                </Typography>
              </Box>
            </Box>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}

export default WeatherApp;
