require('dotenv').config();

const config = {
  // Server config
  port: process.env.PORT || 3000,
  env: process.env.NODE_ENV || 'development',
  
  // Security
  sessionSecret: process.env.SESSION_SECRET,
  
  // Spotify
  spotify: {
    clientId: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
    redirectUri: process.env.SPOTIFY_REDIRECT_URI,
  },
  
  // YouTube
  youtube: {
    apiKey: process.env.YOUTUBE_API_KEY,
    clientId: process.env.YOUTUBE_CLIENT_ID,
    clientSecret: process.env.YOUTUBE_CLIENT_SECRET,
    redirectUri: process.env.YOUTUBE_REDIRECT_URI,
  },
  
  // Validate required config
  validate: function() {

    console.log('Validating configuration...');

    const required = [
      { name: 'SPOTIFY_CLIENT_ID', value: this.spotify.clientId },
      { name: 'SPOTIFY_CLIENT_SECRET', value: this.spotify.clientSecret },
      { name: 'YOUTUBE_API_KEY', value: this.youtube.apiKey },
    ];
    
    for (const key of required) {
      const parts = key.split('.');
      let value = this;
      for (const part of parts) {
        value = value[part];
      }
      if (!value) {
        throw new Error(`Missing required config: ${key}`);
      }
    }
  }
};

// For debugging - log the config object (without secrets)
console.log('Configuration loaded:', {
  port: config.port,
  env: config.env,
  spotifyConfigured: !!config.spotify.clientId,
  youtubeConfigured: !!config.youtube.apiKey,
  sessionSecretConfigured: config.sessionSecret !== 'default-secret-key'
});

module.exports = config; // Export the config object