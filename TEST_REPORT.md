# Test report

## Executed

- Node JavaScript syntax checks and seven simulation tests: countdown, throttle/brake/reverse, boost, barrier response, opponent overtaking, vehicle contact, difficulty, and lap/finish behavior over all 20 mode/track combinations.
- Desktop headless Chromium smoke at 850×420: menu startup, settings navigation and persistence on reload, locked-car Garage path, race startup and HUD, pause/resume, and restart. No uncaught page errors in the successful run. The first smoke attempt exposed an ambiguous programmatic selector for the car control; explicit accessible names were added and the smoke test passed on rerun.
- Shell syntax validation and archive integrity/extraction checks.

Reproduce simulation checks with `node --check app/src/main/assets/race.js`, `node --check app/src/main/assets/game.js`, and `node --test tests/race.test.js`.

## Not executed

Android SDK compilation/lint, Codemagic workflow execution, signing, emulator startup, physical-device multitouch, audio output quality, lifecycle behavior, and frame-rate profiling. Desktop smoke did not play through all four championship rounds or buy an upgrade. No APK or store approval is claimed.

## Device release checklist

1. Install the signed artifact on both an older supported phone and a recent phone. Verify first launch offline, landscape layout, system bars and safe areas.
2. Hold GAS and steering simultaneously; add BOOST; brake into turns. Release fingers outside the controls and verify inputs clear. Check audio volume and mute.
3. Pause via HUD and system Back; background and return. Pause should freeze the lap timer and release inputs. Confirm resume and restart.
4. Complete a Quick Race, all four Championship rounds, a Time Trial and an AI Challenge. Check opponent finishing order, rewards and lap records. Free Drive must not auto-end.
5. Earn and spend credits, upgrade, force-stop, reopen, and verify progress. Measure frame pacing in both graphics presets during a full pack race.
