module.exports = {
  webpack: {
    configure: (webpackConfig, { env, paths }) => {
      // For Chrome extensions, we need to adjust the output config
      webpackConfig.output = {
        ...webpackConfig.output,
        // Change the filename to ensure proper bundle structure for the extension
        filename: 'static/js/[name].js',
        chunkFilename: 'static/js/[name].chunk.js',
      };

      // Set publicPath to ensure correct asset paths in the extension
      webpackConfig.output.publicPath = '/';

      return webpackConfig;
    },
  },
};
