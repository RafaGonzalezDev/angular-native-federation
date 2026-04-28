# Native Federation Angular Example

This workspace contains two independent Angular 21 applications connected with
Native Federation:

- `shell/`: dynamic host served on `http://localhost:4200`.
- `remote-app/`: remote application served on `http://localhost:4201`.

## Key components

- `package.json`: root-level orchestration scripts for starting or building both
  applications without using npm workspaces, preserving each app's independent
  dependency tree.
- `shell/federation.config.js`: publishes Angular packages as shared singletons
  with `requiredVersion: '~21.2.0'`, allowing patch-level differences while
  keeping a single Angular runtime in the shell.
- `shell/public/federation.manifest.json`: maps `remote-app` to
  `http://localhost:4201/remoteEntry.json`.
- `shell/src/app/app.routes.ts`: lazy-loads `remote-app` through
  `loadRemoteModule('remote-app', './Component')`.
- `remote-app/federation.config.js`: exposes `./Component` and marks
  `@angular/*` as external for federated artefacts, so the shell resolves Angular
  dependencies from its own shared import map.
- `remote-app/src/app/app.ts`: standalone Angular component exposed to the shell.

## Dependency versions

The applications intentionally install different Angular and lodash versions:

- `shell`: `@angular/core@21.2.10`.
- `remote-app`: `@angular/core@21.2.9`.
- `shell`: `lodash@4.18.1`.
- `remote-app`: `lodash@4.18.0`.

At runtime, the remote component reports `21.2.10` when rendered through the
shell. This confirms that the component consumes the shell-provided shared
singleton rather than loading its own Angular runtime.

The lodash versions remain different at runtime because both applications share
lodash as `singleton: false`. This demonstrates that Native Federation can keep
framework-level dependencies centralized while still allowing utility
dependencies to resolve per application.

## Rationale

The goal is to test patch-level compatibility without multiplying framework
runtimes. Loading remotes as Web Components would isolate each Angular runtime,
but that does not scale well for many MFEs. Instead, the shell owns Angular as a
shared singleton and remotes externalize Angular from their federated artefacts.

This keeps the remote independently buildable while making the shell the runtime
provider for compatible Angular packages during federation.

Lodash is intentionally configured with a different policy: it is shared as a
non-singleton dependency so each application can resolve its own required
version. This is safer for stateless utility libraries than it would be for
Angular itself.

## Commands

- `npm start`: starts `remote-app` and `shell` together.
- `npm run start:remote`: starts only `remote-app`.
- `npm run start:shell`: starts only `shell`.
- `npm run build`: builds `remote-app` first, then `shell`.
