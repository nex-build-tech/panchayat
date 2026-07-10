module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
    ],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: {
            '@': './src',
            '@components': './src/components',
            '@screens': './src/screens',
            '@features': './src/features',
            '@services': './src/services',
            '@hooks': './src/hooks',
            '@store': './src/store',
            '@translations': './src/translations',
            '@utils': './src/utils',
            '@constants': './src/constants',
            '@api': './src/api',
            '@theme': './src/theme',
            '@assets': './assets',
          },
        },
      ],
    ],
  };
};
