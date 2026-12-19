---
name: r3f-physics
description: Build interactive 3D physics scenes for the web with React Three Fiber and @react-three/rapier, such as falling or stacking objects, bouncing logos, product drops, ball pits, ragdolls, vehicles, collisions and click-to-throw toys, for landing pages, event microsites, games or video b-roll. Use when the user asks for a 3D physics scene, a react-three-rapier or Rapier setup, or physics in a React Three Fiber app.
---

# 3D physics scenes (React Three Fiber + Rapier)

`@react-three/rapier` wraps the Rapier physics engine (WebAssembly) for React Three Fiber: put objects in
`<Physics>`, wrap each moving one in `<RigidBody>`, and they fall, collide and settle.

## Start

- **New scene:** copy `${CLAUDE_PLUGIN_ROOT}/skills/r3f-physics/template/` to a new project folder, `npm install`,
  `npm run dev`. It is a tested Vite + React 19 + three.js scene: 15 boxes dropping on a floor, with shadows.
- **Existing R3F app:** `npm install @react-three/rapier` (needs `@react-three/fiber` 9, React 19, three ≥ 0.159).

## Core API

- `<Physics gravity={[0, -9.81, 0]} debug>`: the world. `debug` draws collider outlines while you build; remove it
  before shipping. Wrap it in `<Suspense>`: Rapier's WASM loads asynchronously.
- `<RigidBody type="dynamic" | "fixed" | "kinematicPosition" colliders="cuboid" | "ball" | "hull" | "trimesh">`.
  Use `fixed` for floors and walls. `hull` suits most imported models; `trimesh` only for static scenery.
- Explicit colliders: `<CuboidCollider args={[hx, hy, hz]} />` (half extents), `BallCollider`, `CapsuleCollider`.
  Use `sensor` plus `onIntersectionEnter` for trigger zones.
- Feel: `restitution` (bounciness, 0–1), `friction`, `mass`/`density`, `linearDamping`/`angularDamping`.
- Pushing things: `const rb = useRef<RapierRigidBody>(null)`, then `rb.current.applyImpulse({x,y,z}, true)` or
  `setLinvel`. Events: `onCollisionEnter={({ other }) => …}`.
- Many identical objects: `<InstancedRigidBodies>` with an `instancedMesh` (hundreds of bodies at 60 fps).
- Joints: `useSphericalJoint`, `useRevoluteJoint`, `useFixedJoint`, `useRopeJoint` (chains, doors, ragdolls).
- The library's README in this repo (`packages/react-three-rapier/readme.md`) and `demo/src/examples/` show every
  feature.

## Check it before calling it done

Physics bugs only show in motion. Run `npm run build && npx vite preview`, then open it in a headless browser
(Playwright Chromium with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`), wait a few seconds
for things to settle, take a screenshot and look at it. Check that nothing falls through the floor, nothing jitters
at rest, objects are in frame, and no errors appear on the console.

## Pitfalls

- **External assets:** drei's `<Environment preset="…">` and Google-hosted fonts download from outside sites
  (raw.githack.com, gstatic.com) at runtime. In locked-down networks (cloud sessions) they fail and can blank the
  scene. Ship your own HDR or font files in `public/` instead, or use plain lights.
- Too-thin floors let fast objects tunnel through: make floors thick or turn on `ccd` for fast bodies.
- Don't move a dynamic body by setting `position` every frame: use impulses, velocities or a kinematic body.
- Keep collider shapes simple; a trimesh on a moving body is slow and unstable.
