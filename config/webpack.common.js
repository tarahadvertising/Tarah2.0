const { CleanWebpackPlugin } = require('clean-webpack-plugin')
const CopyWebpackPlugin = require('copy-webpack-plugin')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const webpack = require('webpack')
const path = require('path')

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
            ignore: ['*.DS_Store', '*.webp'],
          },
          noErrorOnMissing: true,
        },
        {
          from: path.resolve(paths.public, 'images'),
          to: 'public/images',
          globOptions: {
            ignore: ['*.DS_Store', '*.webp'],
          },
          noErrorOnMissing: true,
        },
      ],
    }),

    // Generates an HTML file from a template
    // Generates deprecation warning: https://github.com/jantimon/html-webpack-plugin/issues/1501
    new HtmlWebpackPlugin({
      title: 'Tarah Advertising | Premier Digital Marketing & Branding Agency Dubai',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/template.html', // template file
      filename: 'index.html', // output file
    }),

    new HtmlWebpackPlugin({
      title:
        'NFC Solutions Dubai | Smart NFC Business Cards & Digital Marketing - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/nfc.html', // template file
      filename: 'nfc.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'About Tarah Advertising | Leading Marketing Agency in Dubai',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/about.html', // template file
      filename: 'about.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Contact Tarah Advertising | Get in Touch with Dubai Marketing Experts',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/contact.html', // template file
      filename: 'contact.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Name Board Services Dubai | Custom Signage & Branding Solutions - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/nameboard.html', // template file
      filename: 'nameboard.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Digital Marketing Blog Dubai | Expert Insights & Trends - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/blog.html', // template file
      filename: 'blog.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Web Design Dubai | Professional Website Development Services - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/web-design.html', // template file
      filename: 'web-design.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Advertising Solutions Dubai | Creative Marketing Campaigns - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/advertising.html', // template file
      filename: 'advertising.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Our Portfolio | Marketing & Branding Projects Dubai - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/works.html', // template file
      filename: 'works.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Logo & Branding Dubai | Creative Brand Identity Design - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/branding.html', // template file
      filename: 'branding.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Digital Marketing Dubai | SEO, Social Media & Performance Ads - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/digital-marketing.html', // template file
      filename: 'digital-marketing.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Digital & Offset Printing Dubai | High-Quality Commercial Print - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/printing.html', // template file
      filename: 'printing.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Office Essentials & Corporate Stationery Dubai - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/office-essentials.html', // template file
      filename: 'office-essentials.html', // output file
    }),

    new HtmlWebpackPlugin({
      title: 'Corporate Gifts & Promotional Items Dubai - Tarah Advertising',
      favicon: paths.src + '/images/favicon.png',
      template: paths.src + '/gifts-promotions.html', // template file
      filename: 'gifts-promotions.html', // output file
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

      // HTML: Use raw-loader to import HTML partials
      { test: /\.html$/, use: ['raw-loader'] },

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
