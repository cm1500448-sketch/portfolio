// ── WMO weather code → description + emoji ───────────────
const wmoCodes = {
  0:  ['Clear Sky',                '☀️'],
  1:  ['Mainly Clear',             '🌤️'],
  2:  ['Partly Cloudy',            '⛅'],
  3:  ['Overcast',                 '☁️'],
  45: ['Foggy',                    '🌫️'],
  48: ['Icy Fog',                  '🌫️'],
  51: ['Light Drizzle',            '🌦️'],
  53: ['Moderate Drizzle',         '🌦️'],
  55: ['Dense Drizzle',            '🌧️'],
  61: ['Slight Rain',              '🌧️'],
  63: ['Moderate Rain',            '🌧️'],
  65: ['Heavy Rain',               '🌧️'],
  71: ['Slight Snow',              '🌨️'],
  73: ['Moderate Snow',            '🌨️'],
  75: ['Heavy Snow',               '❄️'],
  80: ['Slight Showers',           '🌦️'],
  81: ['Moderate Showers',         '🌧️'],
  82: ['Violent Showers',          '⛈️'],
  95: ['Thunderstorm',             '⛈️'],
  96: ['Thunderstorm w/ Hail',     '⛈️'],
  99: ['Thunderstorm w/ Heavy Hail','⛈️'],
};

// ── Click a popular-city chip ────────────────────────────
async function searchCity(name) {
  document.getElementById('cityInput').value = name;
  await searchWeather();
}

// ── Main search flow ─────────────────────────────────────
async function searchWeather() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) return;

  showLoading(true);
  hideError();
  hideCard();

  try {
    // Step 1 — geocode the city name
    const geoRes  = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      showError(`City "${city}" not found. Try another name.`);
      return;
    }

    const loc = geoData.results[0];

    // Step 2 — fetch current weather
    const wRes  = await fetch(
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${loc.latitude}&longitude=${loc.longitude}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m` +
      `&wind_speed_unit=kmh&timezone=auto`
    );
    const wData = await wRes.json();
    const c     = wData.current;

    const [condition, icon] = wmoCodes[c.weather_code] || ['Unknown', '🌡️'];

    // Update the card
    document.getElementById('cityDisplay').textContent   = `${loc.name}, ${loc.country_code}`;
    document.getElementById('dateDisplay').textContent   = new Date().toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    });
    document.getElementById('weatherIcon').textContent   = icon;
    document.getElementById('tempDisplay').textContent   = Math.round(c.temperature_2m);
    document.getElementById('conditionDisplay').textContent = condition;
    document.getElementById('humidityVal').textContent   = c.relative_humidity_2m + '%';
    document.getElementById('windVal').textContent       = Math.round(c.wind_speed_10m);
    document.getElementById('feelVal').textContent       = Math.round(c.apparent_temperature) + '°';

    showCard();

  } catch (err) {
    showError('Could not fetch weather. Please check your connection.');
  } finally {
    showLoading(false);
  }
}

// ── UI helpers ───────────────────────────────────────────
function showLoading(v) {
  document.getElementById('loading').style.display = v ? 'block' : 'none';
}
function showError(msg) {
  document.getElementById('errorMsg').textContent = msg;
}
function hideError() {
  document.getElementById('errorMsg').textContent = '';
}
function showCard() {
  document.getElementById('weatherCard').classList.add('show');
}
function hideCard() {
  document.getElementById('weatherCard').classList.remove('show');
}

// ── Enter key on input ───────────────────────────────────
document.getElementById('cityInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') searchWeather();
});

// ── Load a default city on page open ────────────────────
searchCity('Nairobi');
