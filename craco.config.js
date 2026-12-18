const instrumentar = process.env.NODE_ENV !== 'production';

module.exports = {
  babel: {
    plugins: instrumentar
      ? [
          [
            'istanbul',
            {
              exclude: ['**/*.test.js', '**/setupTests.js', '**/mocks/**', '**/index.js'],
            },
          ],
        ]
      : [],
  },
};