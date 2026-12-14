# Android port feasibility (draft)

This upstream contribution evaluates a mobile target using the 2.2.0 release
(commit 157c0ac832cfca6a73b4b423f56a715b197c545a). It is not a release, an
independent app, or a working APK. The existing desktop build is unchanged.
All work remains subject to the Liner license and upstream review.

## Implemented

A separate Vite configuration builds the existing renderer without starting or
bundling Electron's main/preload processes. It retains the original CSP, aliases
and production channel. The result is an intermediate web bundle, not an
installable or functional client on Android.

```sh
pnpm install --frozen-lockfile
pnpm exec vite build --config vite.android.config.ts
```

Output: `dist-android/`. Do not publish the bundle or binaries from this fork.

## Required before an Android APK is usable

| Area | Proposed work |
| --- | --- |
| Runtime | Capacitor or a native Android WebView with a dedicated trusted local origin; deny untrusted navigation and never expose unrestricted native bridges. |
| Authentication | Obtain upstream agreement on the supported Android authentication/session and request-signing integration. Preserve official endpoints, rate limits, human checks and all request validation. Store credentials in Android Keystore-backed storage. |
| Playback | Preserve authorized catalog and playback flows. Evaluate Android Media3, audio focus, media session, foreground playback and notification controls. |
| Storage | Replace desktop file selection, paths and custom local audio protocol with scoped storage and Storage Access Framework. |
| UI | Adapt AppFrame, search, queue, player and dialogs for 320–840 dp, safe areas, IME and touch input; preserve accessible navigation. |
| Desktop-only services | Isolate updater, tray, window management, Discord presence and Touch Bar from mobile lifecycle. |
| CI | Add Android SDK, JDK, pinned Gradle and debug build checks after native integration; no public binary distribution. |

The official Electron preload currently exposes request signing, edge key
handling, auth refresh, local storage operations, playback helpers and window
management through IPC. Simply adding Capacitor cannot provide those services.
Do not fake an authenticated session, weaken CSP, copy signer internals into an
unrelated app, or replace any official service.

## Acceptance criteria

- Desktop typecheck, build and tests continue to pass.
- Android renderer builds without Electron main/preload output.
- Native integration uses only supported official services and does not bypass
  any authentication or signing controls.
- Sign-in, search, playback, pause, seek, queue and synchronized lyrics are
  verified on an Android device, including Android 16 and arm64.
- Screen rotation, background/resume, audio focus and lock-screen controls work.
- Android signing/builds follow the license; no public releases from this fork.

## Validation status

The renderer configuration is a preliminary source change. No native project,
APK, device test or successful Android build is claimed. A maintainer decision
on the official Android runtime/authentication integration is required before
attempting a functional native package.
