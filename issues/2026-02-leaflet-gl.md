In 2026, Windy replaced its Leaflet map by its own leaflet-gl, which behaves differently in a few places plugins rely on:

- `broadcast.on('redrawFinished', …)` no longer fires when the user pans or zooms the map. Listen to the map's `moveend` too:

  ```js
  import { map } from '@windy/map';

  broadcast.on('redrawFinished', redraw);
  map.on('moveend', redraw);
  // and in onDestroy:
  broadcast.off('redrawFinished', redraw);
  map.off('moveend', redraw);
  ```

- `layer.remove()` on a marker or layer that is not on the map throws `This layer is not in a map.` (Leaflet ignored it). `map.removeLayer(layer)` works in both, also for a layer that is not on the map. A layer on the map has `layer.map` (Leaflet had `layer._map`).

- The function returned by the lat/lon interpolator returns a Promise of the values instead of the values:

  ```js
  interpolator({ lat, lon }).then(values => { /* ... */ });
  ```

- A marker click sometimes fires twice for one physical click, so a popup bound by `bindPopup` opens and immediately closes. Opening it after the click works around it:

  ```js
  marker.bindPopup(content).on('click', () => marker.openPopup());
  ```

Example fix: https://github.com/vrana/windy-plugin-pg-mapa/commit/c921cae

Found by searching the code of all Windy plugins: https://github.com/vrana/windy-plugins-all
