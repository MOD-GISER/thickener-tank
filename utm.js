// WGS84 <-> UTM (Kruger n-series, accurate to mm inside a zone). Default zone 35N (EPSG:32635).
const A = 6378137.0, F = 1 / 298.257223563, K0 = 0.9996;
const n = F / (2 - F), n2 = n * n, n3 = n2 * n, n4 = n3 * n, n5 = n4 * n, n6 = n5 * n;
const Ahat = A / (1 + n) * (1 + n2 / 4 + n4 / 64 + n6 / 256);
const alpha = [0,
  n / 2 - 2 * n2 / 3 + 5 * n3 / 16 + 41 * n4 / 180 - 127 * n5 / 288 + 7891 * n6 / 37800,
  13 * n2 / 48 - 3 * n3 / 5 + 557 * n4 / 1440 + 281 * n5 / 630 - 1983433 * n6 / 1935360,
  61 * n3 / 240 - 103 * n4 / 140 + 15061 * n5 / 26880 + 167603 * n6 / 181440,
  49561 * n4 / 161280 - 179 * n5 / 168 + 6601661 * n6 / 7257600,
  34729 * n5 / 80640 - 3418889 * n6 / 1995840,
  212378941 * n6 / 319334400];
const beta = [0,
  n / 2 - 2 * n2 / 3 + 37 * n3 / 96 - n4 / 360 - 81 * n5 / 512 + 96199 * n6 / 604800,
  n2 / 48 + n3 / 15 - 437 * n4 / 1440 + 46 * n5 / 105 - 1118711 * n6 / 3870720,
  17 * n3 / 480 - 37 * n4 / 840 - 209 * n5 / 4480 + 5569 * n6 / 90720,
  4397 * n4 / 161280 - 11 * n5 / 504 - 830251 * n6 / 7257600,
  4583 * n5 / 161280 - 108847 * n6 / 3991680,
  20648693 * n6 / 638668800];
const delta = [0, 2 * n - 2 * n2 / 3 - 2 * n3 + 116 * n4 / 45 + 26 * n5 / 45 - 2854 * n6 / 675,
  7 * n2 / 3 - 8 * n3 / 5 - 227 * n4 / 45 + 2704 * n5 / 315 + 2323 * n6 / 945,
  56 * n3 / 15 - 136 * n4 / 35 - 1262 * n5 / 105 + 73814 * n6 / 2835,
  4279 * n4 / 630 - 332 * n5 / 35 - 399572 * n6 / 14175,
  4174 * n5 / 315 - 144838 * n6 / 6237,
  601676 * n6 / 22275];
const e = Math.sqrt(F * (2 - F));
const rad = Math.PI / 180;

export function llToUTM(lat, lon, zone = 35) {
  const lon0 = (zone * 6 - 183) * rad, phi = lat * rad, dl = lon * rad - lon0;
  const t = Math.sinh(Math.atanh(Math.sin(phi)) - e * Math.atanh(e * Math.sin(phi)));
  const xi = Math.atan2(t, Math.cos(dl)), eta = Math.atanh(Math.sin(dl) / Math.sqrt(1 + t * t));
  let x = eta, y = xi;
  for (let j = 1; j <= 6; j++) {
    x += alpha[j] * Math.cos(2 * j * xi) * Math.sinh(2 * j * eta);
    y += alpha[j] * Math.sin(2 * j * xi) * Math.cosh(2 * j * eta);
  }
  return { E: 500000 + K0 * Ahat * x, N: (lat < 0 ? 10000000 : 0) + K0 * Ahat * y };
}

export function utmToLL(E, N, zone = 35) {
  const xi = (N) / (K0 * Ahat), eta = (E - 500000) / (K0 * Ahat);
  let xp = xi, ep = eta;
  for (let j = 1; j <= 6; j++) {
    xp -= beta[j] * Math.sin(2 * j * xi) * Math.cosh(2 * j * eta);
    ep -= beta[j] * Math.cos(2 * j * xi) * Math.sinh(2 * j * eta);
  }
  const chi = Math.asin(Math.sin(xp) / Math.cosh(ep));
  let phi = chi;
  for (let j = 1; j <= 6; j++) phi += delta[j] * Math.sin(2 * j * chi);
  const lon = (zone * 6 - 183) * rad + Math.atan2(Math.sinh(ep), Math.cos(xp));
  return { lat: phi / rad, lon: lon / rad };
}
