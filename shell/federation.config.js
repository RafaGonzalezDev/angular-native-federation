const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

const angularPackages = [
  '@angular/common',
  '@angular/compiler',
  '@angular/core',
  '@angular/forms',
  '@angular/platform-browser',
  '@angular/router',
];

const sharedAngularSingletons = Object.fromEntries(
  angularPackages.map((packageName) => [
    packageName,
    {
      singleton: true,
      strictVersion: true,
      requiredVersion: '~21.2.0',
      build: 'package',
    },
  ]),
);

module.exports = withNativeFederation({
  name: 'shell',

  shared: {
    ...shareAll(
      { singleton: true, strictVersion: true, requiredVersion: 'auto' },
      {
        overrides: {
          ...sharedAngularSingletons,
          lodash: {
            singleton: false,
            strictVersion: true,
            requiredVersion: 'auto',
            build: 'package',
          },
        },
      },
    ),
  },

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
    // Add further packages you don't need at runtime
  ],

  // Please read our FAQ about sharing libs:
  // https://shorturl.at/jmzH0

  features: {
    // New feature for more performance and avoiding
    // issues with node libs. Comment this out to
    // get the traditional behavior:
    ignoreUnusedDeps: true,
  },
});
