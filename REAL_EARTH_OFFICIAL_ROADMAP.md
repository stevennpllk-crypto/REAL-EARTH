# REAL-EARTH — Official Production Roadmap

## Product vision

Build an original, Tunisia-inspired open-world life and exploration game, beginning with a playable Mahdia district. The project may take inspiration from the breadth and systemic ambition of large open-world games, but it will use original characters, locations, missions, art direction, and code. This roadmap is a production target, not a claim of parity with any commercial AAA release.

## Current verified baseline (2026-12-04)

The `mahdia-life-alpha` branch contains a Three.js / Capacitor Android prototype with:
- A coastal Mahdia-inspired street blockout, promenade, sea, low-rise buildings, street furniture, lighting and a small number of pedestrian NPCs.
- A GLB character pipeline using a rigged Ara3D character asset and GLTFLoader, with idle/walk/run/jump animation selection.
- Touch joystick, camera modes, jump/run/interact controls, HUD and minimap.
- Android APK build, emulator inspection and Appetize upload workflow.
- Cached npm/Ara3D/Gradle/Android SDK dependencies in GitHub Actions.

Latest verified workflow run at roadmap creation: [Run 47434028259](https://github.com/stevennpllk-crypto/REAL-EARTH/actions/runs/47434028259) completed successfully. Earlier runs have shown intermittent gameplay-inspection failures, so movement and input must continue to be verified from logs and screenshots; a green workflow alone is not proof of every gameplay system.

## Production principles

1. Preserve a working Android build at every milestone.
2. Prefer free, redistributable and locally generated assets. Do not introduce paid APIs, subscriptions, cloud services or asset purchases without explicit approval.
3. Profile on low-memory Android hardware before increasing geometry, texture sizes, shadows or draw calls.
4. Separate gameplay simulation from rendering and UI; keep systems testable.
5. Use original or properly licensed assets. Do not copy GTA assets, maps, characters, branding or missions.
6. Do not describe a feature as complete until a reproducible test demonstrates it.

## Milestone 1 — Playable Mahdia vertical slice

Deliver one compact, polished district rather than a large empty map:
- Stable third-person movement, collision, camera follow and touch input.
- Character GLB load validation, animation state validation and fallback behavior.
- One complete exploration mission with checkpoints and completion state.
- A small number of interactive locations and NPC routines.
- Mobile performance budget, frame-time logging and low/medium/high graphics presets.
- Automated tests for boot, start, joystick input, player world-position changes, collision and mission completion.

Acceptance: install and launch the APK on an Android emulator; complete the mission; confirm player coordinates change under touch input; capture screenshots; record frame-time and memory observations. Do not mark acceptance from a screenshot-only check.

## Milestone 2 — Driving and traffic

- Add one original drivable vehicle with touch steering, acceleration, braking and camera follow.
- Implement a simple, stable vehicle controller and collision response.
- Add a small traffic loop with predictable NPC vehicles and pedestrian avoidance.
- Keep the first vehicle and traffic density low enough for Android.

Acceptance: enter/exit vehicle, drive a defined route, stop at checkpoints and complete repeatable tests.

## Milestone 3 — Living district

- Add time-of-day progression and lightweight weather states.
- Give pedestrians schedules, destinations and simple reactions to nearby events.
- Add interiors selectively, beginning with one enterable building.
- Add save/load for player position and mission state.

Acceptance: repeatable NPC schedule, weather transition, interior transition and save/load tests.

## Milestone 4 — Expand the world

- Build neighboring Mahdia districts from modular, measured environment assets.
- Stream district chunks and unload distant assets.
- Improve road networks, landmarks, coastline and navigation.
- Add original missions and activities that suit the setting.

Acceptance: cross-district travel without unacceptable frame-time spikes or memory growth on target Android devices.

## Immediate engineering priorities

1. Inspect and profile the current player/joystick pipeline on Android.
2. Replace any placeholder pedestrian geometry with a small reusable rigged NPC set only after the main player is stable.
3. Establish a repeatable benchmark scene and record FPS/frame time, memory and APK size.
4. Implement a first drivable vehicle only after movement, collision and camera tests are reliable.
5. Keep each milestone in a focused pull request and retain the last known-good APK artifact.

## Scope and honest status

This is an ambitious staged project. The current branch is a prototype, not an AAA open world. Reaching the visual density, animation quality, simulation depth and production scale of a major commercial title requires substantial original art, engineering, testing and hardware resources. The near-term goal is a convincing, stable, playable Mahdia vertical slice that can be expanded without discarding the existing work.
