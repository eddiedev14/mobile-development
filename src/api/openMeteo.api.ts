import axios from 'axios';

export const OpenMeteoAPI = axios.create({
  baseURL: 'https://api.open-meteo.com/v1',
});
