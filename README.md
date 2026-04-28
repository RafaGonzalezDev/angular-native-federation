# Angular Native Federation Runtime Sharing

This repository is a small Native Federation playground for validating runtime
dependency sharing between Angular applications.

It contains:

- `shell/`: Angular 21 host application served on `http://localhost:4200`.
- `remote-app/`: Angular 21 remote application served on `http://localhost:4201`.

## Purpose

The main goal is to prove two dependency-sharing strategies side by side:

- Angular is shared from the shell as a singleton runtime.
- Lodash is allowed to resolve as separate versions per application.

The applications intentionally install different package versions:

| Package         | Shell     | Remote   |
| --------------- | --------- | -------- |
| `@angular/core` | `21.2.10` | `21.2.9` |
| `lodash`        | `4.18.1`  | `4.18.0` |

When the remote is loaded through the shell, both applications report
`@angular/core 21.2.10`, because the remote consumes Angular from the shell. In
contrast, lodash remains split: the shell reports `4.18.1` and the remote
reports `4.18.0`.

## Design

The shell owns the Angular runtime and publishes Angular packages as shared
singletons with `requiredVersion: '~21.2.0'`. This allows patch-level version
differences while keeping one Angular runtime active in the composed app.

The remote exposes `./Component` and marks `@angular/*` as external for its
federated artefacts. That forces the browser import map from the shell to resolve
Angular dependencies.

Lodash is configured as `singleton: false` in both applications. This
demonstrates how a stateless utility dependency can safely use different runtime
versions while framework-level dependencies stay centralized.

## Commands

Install dependencies in each package before running the apps:

```sh
npm install
npm --prefix shell install
npm --prefix remote-app install
```

Start both applications:

```sh
npm start
```

Build both applications:

```sh
npm run build
```

Useful targeted commands:

```sh
npm run start:shell
npm run start:remote
npm run build:shell
npm run build:remote
```

## Browser Verification

Open:

```text
http://localhost:4200/remote
```

Expected UI:

```text
Shell  @angular/core 21.2.10  lodash 4.18.1
Remote @angular/core 21.2.10  lodash 4.18.0
```

In DevTools > Network, useful filters are:

- `_angular_core`: should resolve from `localhost:4200`.
- `lodash`: should resolve from both `localhost:4200` and `localhost:4201`.
- `remoteEntry.json`: should show the shell and remote federation metadata.
- `Component`: should come from `localhost:4201`.

The important signal is that Angular is centralized through the shell while
lodash demonstrates independent per-application resolution.
