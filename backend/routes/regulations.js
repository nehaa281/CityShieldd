const express = require('express');
const axios = require('axios');
const router = express.Router();

// Very lightweight RSS parser (titles, links, dates)
const parseRss = (xml) => {
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;
  while ((match = itemRegex.exec(xml)) !== null && items.length < 12) {
    const itemXml = match[1];
    const getTag = (tag) => {
      const m = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`).exec(itemXml);
      return m ? m[1].replace(/<!\\[CDATA\\[(.*?)\\]\\]>/g, '$1').trim() : null;
    };
    items.push({
      title: getTag('title'),
      link: getTag('link'),
      pubDate: getTag('pubDate'),
      source: getTag('source')
    });
  }
  return items.filter(i => i.title && i.link);
};

// GET /api/regulations/news?q=...
router.get('/news', async (req, res) => {
  try {
    const q = req.query.q || 'Environmental Protection Act India OR MoEFCC OR CPCB OR DPCC';
    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-IN&gl=IN&ceid=IN:en`;
    const { data } = await axios.get(url, { 
      timeout: 10000,
      headers: {
        'User-Agent': 'CityShield/1.0 (+https://example.com)',
        'Accept': 'application/rss+xml, text/xml;q=0.9, */*;q=0.8'
      }
    });
    const items = parseRss(data).map(i => ({
      title: i.title,
      url: i.link,
      date: i.pubDate,
      source: i.source
    }));
    res.json({ success: true, query: q, items });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch news' });
  }
});

// Helper to geocode a location to lat/lng
const geocode = async (location) => {
  try {
    const resp = await axios.get(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(location)}&format=json&limit=1`, {
      headers: { 'User-Agent': 'CityShield-Regulations' }
    });
    if (resp.data && resp.data.length > 0) {
      return {
        lat: parseFloat(resp.data[0].lat),
        lng: parseFloat(resp.data[0].lon)
      };
    }
  } catch {}
  // Default to New Delhi
  return { lat: 28.6139, lng: 77.2090 };
};

// GET /api/regulations/weather-alerts?location=New%20Delhi
// Simple rule-based alerts from Open-Meteo hourly precipitation and wind
router.get('/weather-alerts', async (req, res) => {
  try {
    const location = req.query.location || 'New Delhi';
    const coords = await geocode(location);

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lng}&hourly=precipitation,rain,precipitation_probability,weathercode,wind_speed_10m,snowfall,temperature_2m&timezone=auto&timeformat=unixtime`;
    const { data } = await axios.get(url, { timeout: 8000 });

    const hours = data?.hourly?.time || []; // unix seconds
    const precip = data?.hourly?.precipitation || [];
    const rainMm = data?.hourly?.rain || [];
    const precipProb = data?.hourly?.precipitation_probability || [];
    const weatherCode = data?.hourly?.weathercode || [];
    const windMs = data?.hourly?.wind_speed_10m || [];
    const snowfallCm = data?.hourly?.snowfall || [];
    const tempC = data?.hourly?.temperature_2m || [];

    const alerts = [];

    for (let i = 0; i < hours.length; i++) {
      const timeMs = (hours[i] ?? 0) * 1000;
      const p = rainMm[i] ?? (precip[i] ?? 0); // mm/h rain amount
      const prob = precipProb[i] ?? 0; // %
      const wc = weatherCode[i] ?? null;
      const wMs = windMs[i] ?? 0; // m/s
      const wKmh = Math.round(wMs * 3.6);

      // Rain (use rate + probability + weather code)
      const isThunder = wc === 95 || wc === 96 || wc === 99;
      const isRainCode = wc === 61 || wc === 63 || wc === 65 || wc === 80 || wc === 81 || wc === 82;
      if (isThunder || p >= 1 || (prob >= 50 && isRainCode)) {
        const sevHigh = isThunder || p >= 4 || prob >= 80;
        alerts.push({
          type: isThunder ? 'Thunderstorm' : 'Rain',
          severity: sevHigh ? 'High' : 'Moderate',
          message: isThunder
            ? `Thunderstorm risk. Stop outdoor operations, crane work, and secure materials.`
            : `Rain expected. Consider halting concrete or excavation work.`,
        time: timeMs,
          value: Math.round((p ?? 0) * 10) / 10,
          prob
        });
      }
    const snow = snowfallCm[i] ?? 0; // cm/h
    if (snow >= 1) {
      alerts.push({
        type: 'Snow',
        severity: snow >= 3 ? 'High' : 'Moderate',
        message: `Heavy snowfall. Stop crane operations and high-elevation work.`,
        time: timeMs,
        value: Math.round(snow * 10) / 10
      });
    }
      if (wKmh >= 36) {
        alerts.push({
          type: 'Wind',
          severity: wKmh >= 60 ? 'High' : 'Moderate',
        message: `Strong winds. Stop tower crane and high-elevation work.`,
        time: timeMs,
        value: wKmh
        });
      }
    }

    // Only next 24h
    const now = Date.now();
  const next24 = alerts
    .filter(a => a.time >= now && a.time <= now + 24 * 3600 * 1000)
    .sort((a, b) => a.time - b.time);

  const merged = [];
  for (const a of next24) {
    const last = merged[merged.length - 1];
    if (
      last &&
      last.type === a.type &&
      last.severity === a.severity &&
      a.time - last._lastTime <= 90 * 60 * 1000
    ) {
      last._lastTime = a.time;
      last.end = a.time;
      last.min = Math.min(last.min, a.value);
      last.max = Math.max(last.max, a.value);
      last.count += 1;
    } else {
      merged.push({
        type: a.type,
        severity: a.severity,
        time: a.time,
        end: a.time,
        min: a.value,
        max: a.value,
        count: 1,
        _lastTime: a.time
      });
    }
  }

  const summarized = merged.map(m => {
    let msg;
    if (m.type === 'Wind') {
      msg = m.min === m.max
        ? `Strong winds (~${m.max} km/h). Stop tower crane and high-elevation work.`
        : `Strong winds (~${m.min}–${m.max} km/h). Stop tower crane and high-elevation work.`;
    } else if (m.type === 'Thunderstorm') {
      msg = `Thunderstorm risk. Stop outdoor operations, crane work, and secure materials.`;
    } else if (m.type === 'Snow') {
      msg = m.min === m.max
        ? `Heavy snowfall (~${m.max} cm/h). Stop crane and high-elevation work.`
        : `Heavy snowfall (~${m.min}–${m.max} cm/h). Stop crane and high-elevation work.`;
    } else {
      const heavy = m.max >= 4;
      msg = m.min === m.max
        ? `${heavy ? 'Heavy rain' : 'Rain'} (~${m.max} mm/h). Consider halting concrete or excavation work.`
        : `${heavy ? 'Heavy rain' : 'Rain'} (~${m.min}–${m.max} mm/h). Consider halting concrete or excavation work.`;
    }
    return {
      type: m.type,
      severity: m.severity,
      message: msg,
      time: m.time,
      end: m.end
    };
  }).slice(0, 12);

    res.json({
      success: true,
      location,
      coordinates: coords,
    alerts: summarized
    });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch weather alerts' });
  }
});

// GET /api/regulations/local-bans?region=delhi-ncr
// Uses Google News RSS for GRAP/Construction ban headlines
router.get('/local-bans', async (req, res) => {
  try {
    const region = (req.query.region || 'delhi-ncr').toLowerCase();
    const queries = {
      'delhi-ncr': 'GRAP Delhi NCR construction ban OR CAQM Delhi',
      'mumbai': 'construction ban Mumbai pollution',
      'india': 'construction ban environmental pollution India'
    };
    const q = queries[region] || queries['delhi-ncr'];
    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-IN&gl=IN&ceid=IN:en`;
    const { data } = await axios.get(url, { 
      timeout: 10000,
      headers: {
        'User-Agent': 'CityShield/1.0 (+https://example.com)',
        'Accept': 'application/rss+xml, text/xml;q=0.9, */*;q=0.8'
      }
    });
    const items = parseRss(data).map(i => ({
      title: i.title,
      url: i.link,
      date: i.pubDate,
      source: i.source
    }));
    res.json({ success: true, region, items });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch local bans' });
  }
});

// Meteoalarm country feeds (Europe)
const METEOALARM_FEEDS = {
  'andorra': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-andorra',
  'austria': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-austria',
  'belgium': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-belgium',
  'bosnia and herzegovina': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-bosnia-herzegovina',
  'bulgaria': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-bulgaria',
  'croatia': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-croatia',
  'cyprus': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-cyprus',
  'czech republic': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-czechia',
  'czechia': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-czechia',
  'denmark': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-denmark',
  'estonia': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-estonia',
  'finland': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-finland',
  'france': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-france',
  'germany': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-germany',
  'greece': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-greece',
  'hungary': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-hungary',
  'iceland': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-iceland',
  'ireland': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-ireland',
  'israel': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-israel',
  'italy': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-italy',
  'latvia': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-latvia',
  'lithuania': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-lithuania',
  'luxembourg': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-luxembourg',
  'malta': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-malta',
  'moldova': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-moldova',
  'montenegro': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-montenegro',
  'netherlands': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-netherlands',
  'north macedonia': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-republic-of-north-macedonia',
  'norway': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-norway',
  'poland': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-poland',
  'portugal': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-portugal',
  'romania': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-romania',
  'serbia': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-serbia',
  'slovakia': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-slovakia',
  'slovenia': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-slovenia',
  'spain': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-spain',
  'sweden': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-sweden',
  'switzerland': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-switzerland',
  'ukraine': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-ukraine',
  'united kingdom': 'https://feeds.meteoalarm.org/feeds/meteoalarm-legacy-atom-united-kingdom'
};

const parseAtom = (xml) => {
  const entries = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
  let match;
  while ((match = entryRegex.exec(xml)) !== null && entries.length < 20) {
    const ex = match[1];
    const tag = (name, attr) => {
      if (attr) {
        const m = new RegExp(`<${name}[^>]*${attr}=\"([^\"]+)\"[^>]*>`).exec(ex);
        return m ? m[1] : null;
      }
        const m = new RegExp(`<${name}[^>]*>([\\s\\S]*?)<\\/${name}>`).exec(ex);
        return m ? m[1].replace(/<!\\[CDATA\\[(.*?)\\]\\]>/g, '$1').trim() : null;
    };
    const title = tag('title');
    const href = tag('link', 'href');
    const summary = tag('summary');
    if (title && href) {
      entries.push({ title, url: href, summary });
    }
  }
  return entries;
};

// GET /api/regulations/weather-warnings?location=Lisbon
router.get('/weather-warnings', async (req, res) => {
  try {
    const location = req.query.location || 'Dublin';
    const geoRes = await axios.get(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(location)}&format=json&limit=1&addressdetails=1`, {
      headers: { 'User-Agent': 'CityShield-Regulations' }
    });
    let country = 'europe';
    let code = null;
    if (geoRes.data && geoRes.data.length > 0) {
      const addr = geoRes.data[0].address || {};
      country = (addr.country || 'europe').toString().toLowerCase();
      code = (addr.country_code || '').toString().toLowerCase();
    }
    country = country.replace('republic of ', '').replace('kingdom of ', '').trim();
    // Prefer country_code mapping when available
    const codeToCountry = {
      'ie': 'ireland',
      'gb': 'united kingdom',
      'uk': 'united kingdom',
      'pt': 'portugal',
      'es': 'spain',
      'fr': 'france',
      'de': 'germany',
      'it': 'italy',
      'se': 'sweden',
      'no': 'norway',
      'fi': 'finland',
      'pl': 'poland',
      'cz': 'czechia',
      'dk': 'denmark',
      'nl': 'netherlands',
      'ch': 'switzerland',
      'at': 'austria',
      'gr': 'greece'
    };
    const mappedCountry = code && codeToCountry[code] ? codeToCountry[code] : country;
    const feed = METEOALARM_FEEDS[mappedCountry];
    if (!feed) {
      return res.json({ success: true, location, country: mappedCountry, items: [] });
    }
    const { data } = await axios.get(feed, {
      timeout: 10000,
      headers: { 'User-Agent': 'CityShield/1.0', 'Accept': 'application/atom+xml,text/xml;q=0.9,*/*;q=0.8' }
    });
    const items = parseAtom(data);
    res.json({ success: true, location, country: mappedCountry, items });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch weather warnings' });
  }
});

router.get('/weather-recent', async (req, res) => {
  try {
    const location = req.query.location || 'New Delhi';
    const coords = await geocode(location);
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lng}&hourly=rain,snowfall,weathercode,wind_speed_10m&timezone=auto&timeformat=unixtime&past_days=7`;
    const { data } = await axios.get(url, { timeout: 10000 });
    const hours = data?.hourly?.time || [];
    const rain = data?.hourly?.rain || [];
    const snow = data?.hourly?.snowfall || [];
    const wc = data?.hourly?.weathercode || [];
    const windMs = data?.hourly?.wind_speed_10m || [];
    const events = [];
    for (let i = 0; i < hours.length; i++) {
      const t = (hours[i] ?? 0) * 1000;
      const r = rain[i] ?? 0;
      const s = snow[i] ?? 0;
      const w = Math.round((windMs[i] ?? 0) * 3.6);
      const code = wc[i] ?? null;
      const thunder = code === 95 || code === 96 || code === 99;
      if (r >= 10) {
        events.push({ type: 'Rain', severity: r >= 20 ? 'High' : 'Moderate', time: t, value: Math.round(r * 10) / 10 });
      }
      if (s >= 1) {
        events.push({ type: 'Snow', severity: s >= 3 ? 'High' : 'Moderate', time: t, value: Math.round(s * 10) / 10 });
      }
      if (thunder) {
        events.push({ type: 'Thunderstorm', severity: 'High', time: t, value: null });
      }
      if (w >= 60) {
        events.push({ type: 'Wind', severity: 'High', time: t, value: w });
      }
    }
    events.sort((a, b) => a.time - b.time);
    const merged = [];
    for (const e of events) {
      const last = merged[merged.length - 1];
      if (last && last.type === e.type && last.severity === e.severity && e.time - last._end <= 3 * 60 * 60 * 1000) {
        last._end = e.time;
        last.end = e.time;
        if (e.value !== null && e.value !== undefined) {
          last.min = Math.min(last.min, e.value);
          last.max = Math.max(last.max, e.value);
        }
      } else {
        merged.push({
          type: e.type,
          severity: e.severity,
          time: e.time,
          end: e.time,
          min: e.value,
          max: e.value,
          _end: e.time
        });
      }
    }
    const items = merged.map(m => {
      let message;
      if (m.type === 'Rain') {
        const heavy = (m.max ?? 0) >= 20;
        message = m.min === m.max || m.min === undefined
          ? `${heavy ? 'Heavy rain' : 'Rain'} (~${m.max} mm/h) in the last week.`
          : `${heavy ? 'Heavy rain' : 'Rain'} (~${m.min}–${m.max} mm/h) in the last week.`;
      } else if (m.type === 'Snow') {
        const heavy = (m.max ?? 0) >= 3;
        message = m.min === m.max || m.min === undefined
          ? `${heavy ? 'Heavy snowfall' : 'Snowfall'} (~${m.max} cm/h) in the last week.`
          : `${heavy ? 'Heavy snowfall' : 'Snowfall'} (~${m.min}–${m.max} cm/h) in the last week.`;
      } else if (m.type === 'Thunderstorm') {
        message = `Thunderstorm episodes in the last week.`;
      } else {
        message = m.min === m.max || m.min === undefined
          ? `Severe winds (~${m.max} km/h) in the last week.`
          : `Severe winds (~${m.min}–${m.max} km/h) in the last week.`;
      }
      return { type: m.type, severity: m.severity, message, time: m.time, end: m.end };
    }).slice(0, 12);
    res.json({ success: true, location, coordinates: coords, items });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Failed to fetch recent weather impacts' });
  }
});
module.exports = router;
