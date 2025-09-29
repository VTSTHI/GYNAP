// Environment configuration for different deployment stages
const config = {
  development: {
    API_URL: 'http://localhost:5001/api'
  },
  production: {
    API_URL: process.env.REACT_APP_API_URL || 'https://your-railway-app.railway.app/api'
  }
};

const environment = process.env.NODE_ENV || 'development';

export default config[environment];
