export async function fetchEarthquakes() {
  try {
    const response = await fetch('/api/earthquakes');
    const data = await response.json();

    // Transform object of No1, No2... to array
    const list = Object.keys(data)
      .filter(key => key.startsWith('No'))
      .map(key => {
        const item = data[key];
        return {
          id: item.EventID,
          mag: item.magnitude,
          loc: item.location,
          time: item.time,
          depth: item.depth + 'km',
          color: getMagColor(item.magnitude)
        };
      });
    return list;
  } catch (error) {
    console.error('Failed to fetch earthquakes:', error);
    return [];
  }
}

export async function fetchAlerts() {
  const alerts = [];
  try {
    const response = await fetch('/api/alerts');
    const data = await response.json();

    if (data.sc && data.sc.EventID) {
      alerts.push({
        id: data.sc.EventID,
        type: 'earthquake_warning',
        title: '地震预警 (EEW) - 四川/周边',
        content: `${data.sc.HypoCenter} 发生 M${data.sc.Magunitude} 地震，预计烈度 ${data.sc.MaxIntensity}`,
        severity: 'high'
      });
    }

    if (data.jma && data.jma.EventID) {
        alerts.push({
            id: data.jma.EventID,
            type: 'earthquake_warning',
            title: '紧急地震速报 (Japan)',
            content: `${data.jma.Hypocenter || data.jma.HypoCenter} 发生 M${data.jma.Magunitude} 地震，预计震度 ${data.jma.MaxIntensity}`,
            severity: 'high'
        });
    }
  } catch (error) {
    console.error('Failed to fetch alerts:', error);
  }
  return alerts;
}

export async function fetchWeather() {
    try {
        const response = await fetch('/api/weather');
        const data = await response.json();
        const current = data.current_condition[0];
        return {
            type: 'weather',
            content: `天气：${current.lang_zh ? current.lang_zh[0].value : current.weatherDesc[0].value}, 气温 ${current.temp_C}°C`
        };
    } catch (error) {
        return null;
    }
}

function getMagColor(mag) {
  const m = parseFloat(mag);
  if (m >= 7.0) return 'bg-red-600';
  if (m >= 6.0) return 'bg-red-500';
  if (m >= 5.0) return 'bg-orange-500';
  if (m >= 4.0) return 'bg-yellow-500';
  if (m >= 3.0) return 'bg-blue-500';
  return 'bg-slate-400';
}
