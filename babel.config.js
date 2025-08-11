module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      // The `babel-plugin-react-compiler` is crucial for RSCs
      "babel-plugin-react-compiler",
      // This plugin is also often required for async/await in certain contexts
      "@babel/plugin-transform-runtime",
    ],
  };
};
