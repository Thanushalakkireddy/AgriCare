import axios from 'axios';
export async function getWeather(req, res, next) {
  try {
    const lat = Number(req.query.lat ?? 16.5062), lon = Number(req.query.lon ?? 80.6480);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return res.status(400).json({ message: 'Invalid coordinates.' });
    const { data } = await axios.get('https://api.open-meteo.com/v1/forecast', { params: {
      latitude: lat, longitude: lon,
      current: 'temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m',
      daily: 'temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code',
      forecast_days: 7, timezone: 'auto'
    }, timeout: 10000 });
    res.json(data);
  } catch (err) { next(err); }
}
