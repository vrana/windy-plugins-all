In 2026, Windy switched `getPointForecastData` from `@windy/fetch` to version 3 of its forecast API. Plugins written for the old format show no or wrong forecast data.

The third parameter is now an object saying which extra parts to include, e.g. `{ header: true, celestial: true }`. A string there, such as the plugin name or `'detail'`, makes the request fail (Windy sends `include=0,1,2,…`, one number per character of the string). Without the third parameter, `header`, `celestial` and `summary` are included.

Renamed or removed fields in `data`:

| Old | New |
| --- | --- |
| `temp` | `temperature` |
| `feelTemp` | `feelTemperature` |
| `mm` | `precipAmount` |
| `snowPrecip` | `precipSnowAmount` |
| `convPrecip` | `precipConvectiveAmount` |
| `gust` | `windGust` |
| `rain`, `snow` | `precipType` |
| `day` | removed, use `ts` |
| `rh`, `dewPoint`, `weathercode` | removed |

`ts`, `hour`, `isDay`, `icon`, `moonPhase`, `wind`, `windDir` and `pressure` stay. Sunrise and sunset are in `celestial.sunriseTs` and `celestial.sunsetTs`, not in `header`; for a day/night icon, the per-step `isDay` is simpler.

The forecast of the detail view (formerly the `'detail'` argument) is `getDetailPointForecastData({ model, lat, lon, step, days })`.

To also work in Windy clients that still return the old format, read both names:

```js
const forecast = await getPointForecastData(model, { lat, lon, step: 1 });
const { data } = forecast.data;
const temperature = data.temperature ?? data.temp;
const gust = data.windGust ?? data.gust;
const precip = data.precipAmount ?? data.mm;
```

Example fix: https://github.com/vrana/windy-plugin-pg-mapa/commit/e1459aa

Found by searching the code of all Windy plugins: https://github.com/vrana/windy-plugins-all
