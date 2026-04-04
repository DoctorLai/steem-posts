module.exports = {
  apps: [
    {
      name: 'steem-posts-sync',
      script: './src/index.js',
      cron_restart: '0 * * * *',
      autorestart: false,
      env: {
        NODE_ENV: 'production'
      }
    }
  ]
};
