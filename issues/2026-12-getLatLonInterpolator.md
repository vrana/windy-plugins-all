Windy client 52 (December 2026) replaced `getLatLonInterpolator()` from `@windy/interpolator` by `getLatLonInterpolatorSync()`. The import doesn't fail, but `getLatLonInterpolator` is now `undefined`, so calling it throws `getLatLonInterpolator is not a function` (`o is not a function` in minified code) and the plugin stops working.

`getLatLonInterpolatorSync()` returns the interpolator directly instead of a Promise of it. The interpolator itself still returns a Promise.

Older clients, e.g. the mobile app before its update, still have only `getLatLonInterpolator()`. To support both, import both and use whichever exists:

```js
import { getLatLonInterpolator, getLatLonInterpolatorSync } from '@windy/interpolator';

const interpolator = getLatLonInterpolatorSync
	? getLatLonInterpolatorSync()
	: await getLatLonInterpolator();
```

Or, if the code uses `.then()`:

```js
Promise.resolve(getLatLonInterpolatorSync ? getLatLonInterpolatorSync() : getLatLonInterpolator())
	.then(interpolator => { /* ... */ });
```

Example fix: https://github.com/vrana/windy-plugin-pg-mapa/commit/e2442f15d49e0a560a492ca59aae43e78270cc1b

Found by searching the code of all Windy plugins: https://github.com/vrana/windy-plugins-all
