const path = require('path');
const Handlebars = require('handlebars');
const CopyPlugin = require('copy-webpack-plugin');
const NodemonPlugin = require('nodemon-webpack-plugin');

const page = {
  title: 'Multiplayer Game',
  subtitle: 'websocket',
  contact: 'http://www.linkedin.com/in/mostafabita',
  css: ['https://fonts.googleapis.com/css?family=Roboto:400,500,700,900&display=swap'],
  js: ['https://cdnjs.cloudflare.com/ajax/libs/jquery/3.4.1/jquery.min.js', 'client.js'],
};

module.exports = {
  mode: 'development',
  devtool: 'eval-source-map',
  entry: {
    client: './src/client/main.js',
  },
  output: {
    filename: '[name].js',
    path: path.resolve(__dirname, 'dist'),
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        { from: 'src/client/favicon.png' },
        { from: 'src/client/assets', to: 'assets' },
        { from: 'src/server/main.js', to: 'server.js' },
        {
          from: 'src/client/index.hbs',
          to: 'index.html',
          transform: (content) => Handlebars.compile(content.toString())(page),
        },
      ],
    }),
    new NodemonPlugin({
      watch: path.resolve('./dist'),
      script: './dist/server.js',
      browser: 'google chrome',
    }),
  ],
  module: {
    rules: [
      {
        test: /\.m?js$/,
        exclude: /(node_modules|bower_components)/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'],
          },
        },
      },
      {
        test: /\.s[ac]ss$/i,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            // Root-relative URLs (e.g. `/assets/like.svg`) are served by express, not bundled
            options: { url: { filter: (url) => !url.startsWith('/') } },
          },
          {
            loader: 'sass-loader',
            options: {
              // Bootstrap 4 relies on `@import` and other features deprecated by Dart Sass
              sassOptions: { quietDeps: true, silenceDeprecations: ['import'] },
            },
          },
        ],
      },
    ],
  },
};
