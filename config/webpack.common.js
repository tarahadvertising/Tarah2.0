const { CleanWebpackPlugin } = require('clean-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const webpack = require('webpack')

const paths = require('./paths')

module.exports = {
  // Where webpack looks to start building the bundle
  entry: [paths.src + '/index.js'],

  // Where webpack outputs the assets and bundles
  output: {
    path: paths.build,
    filename: '[name].bundle.js',
    publicPath: '/',
  },
  // Customize the webpack build process
  plugins: [
    // Removes/cleans build folders and unused assets when rebuilding
    new CleanWebpackPlugin(),

    // Copies files from target to destination folder
    new CopyWebpackPlugin({
      patterns: [
        {
          from: paths.public,
          to: 'public',
          globOptions: {
            ignore: ['*.DS_Store'],
          },
          noErrorOnMissing: true,
        },
      ],
    }),

    // Generates an HTML file from a template
    // Generates deprecation warning: https://github.com/jantimon/html-webpack-plugin/issues/1501
    new HtmlWebpackPlugin({
      title: 'Tarah Advertising - Strategic Advertising & Branding in Dubai',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/template.html', // template file
      filename: 'index.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'NFC Solutions - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/nfc.html', // template file
      filename: 'nfc.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'About Us - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/about.html', // template file
      filename: 'about.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Contact Us - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/contact.html', // template file
      filename: 'contact.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Name Board Services - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/nameboard.html', // template file
      filename: 'nameboard.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Blog - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/blog.html', // template file
      filename: 'blog.html', // output file
    }),

    new webpack.ProvidePlugin({
      $: 'jquery',
      jQuery: 'jquery',
    }),
  ],

  // Determine how modules within the project are treated
  module: {
    rules: [
      // JavaScript: Use Babel to transpile JavaScript files
      { test: /\.js$/, use: ['babel-loader'] },

      // Fonts and SVGs: Inline files
      { test: /\.(woff(2)?|eot|ttf|otf|svg|)$/, type: 'asset/inline' },

      {
        test: /\.(?:ico|gif|png|jpg|jpeg|webp)$/i, // Define which file types should be processed by file-loader (in this case, images)
        use: [
          {
            loader: 'file-loader', // Specify the file-loader
            options: {
              name: '[name].[ext]', // Define the name and extension of the output file
              outputPath: 'assets/images/', // Specify the output directory (relative to the output path)
            },
          },
        ],
      },
    ],
  },

  resolve: {
    modules: [paths.src, 'node_modules'],
    extensions: ['.js', '.jsx', '.json'],
    alias: {
      '@': paths.src,
      assets: paths.public,
    },
  },
}
