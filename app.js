(() => {
  const config = window.REAL_EARTH_CONFIG || {};
  const status = document.getElementById('map-status');
  const setStatus = (message) => { if (status) status.textContent = message; };
  let map = null;
  let geocoder = null;

  function updatePlace(title, description, lat, lng) {
    document.getElementById('place-title').textContent = title;
    document.getElementById('place-description').textContent = description;
    document.getElementById('latitude').textContent = Number(lat).toFixed(5) + '°';
    document.getElementById('longitude').textContent = Number(lng).toFixed(5) + '°';
  }

  function initMap() {
    const center = { lat: 20, lng: 0 };
    map = new google.maps.Map(document.getElementById('map'), {
      center, zoom: 2, minZoom: 2, maxZoom: 21,
      mapTypeId: 'satellite', streetViewControl: false,
      mapTypeControl: false, fullscreenControl: false,
      clickableIcons: true, gestureHandling: 'greedy',
      keyboardShortcuts: true
    });
    geocoder = new google.maps.Geocoder();
    map.addListener('click', (event) => {
      if (!event.latLng) return;
      const lat = event.latLng.lat(), lng = event.latLng.lng();
      updatePlace('Selected location', 'Coordinates selected from the map.', lat, lng);
    });
    map.addListener('maptypeid_changed', () => {
      document.querySelectorAll('[data-map-type]').forEach((button) =>
        button.classList.toggle('active', button.dataset.mapType === map.getMapTypeId()));
    });
    document.querySelectorAll('[data-map-type]').forEach((button) => button.addEventListener('click', () => map.setMapTypeId(button.dataset.mapType)));
    document.getElementById('zoom-in').addEventListener('click', () => map.setZoom(Math.min(21, (map.getZoom() || 2) + 1)));
    document.getElementById('zoom-out').addEventListener('click', () => map.setZoom(Math.max(2, (map.getZoom() || 2) - 1)));
    document.getElementById('tilt-btn').addEventListener('click', () => {
      const isTilted = (map.getTilt() || 0) > 0;
      map.setTilt(isTilted ? 0 : 45);
      map.setHeading(isTilted ? 0 : 0);
    });
    document.getElementById('search-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const query = document.getElementById('place-search').value.trim();
      if (!query) return;
      geocoder.geocode({ address: query }, (results, resultStatus) => {
        if (resultStatus === 'OK' && results[0]) {
          const result = results[0], location = result.geometry.location;
          map.panTo(location); map.setZoom(13);
          updatePlace(result.formatted_address, 'Place found using Google Maps geocoding.', location.lat(), location.lng());
        } else setStatus('No result found. Try a more specific place name.');
      });
    });
    document.getElementById('locate-btn').addEventListener('click', () => {
      if (!navigator.geolocation) { setStatus('Location is not supported by this browser.'); return; }
      navigator.geolocation.getCurrentPosition((position) => {
        const point = { lat: position.coords.latitude, lng: position.coords.longitude };
        map.panTo(point); map.setZoom(14);
        updatePlace('Your location', 'Approximate device location.', point.lat, point.lng);
      }, () => setStatus('Location permission was not granted.'), { enableHighAccuracy: true, timeout: 10000 });
    });
    map.addListener('idle', () => setStatus('Map ready · zoom and explore'));
    setStatus('Map ready · zoom and explore');
    window.REAL_EARTH_MAP = map;
  }

  function loadGoogleMaps() {
    const key = config.GOOGLE_MAPS_API_KEY;
    if (!key || key === 'YOUR_GOOGLE_MAPS_API_KEY') {
      setStatus('Add your Google Maps API key in app-config.js to activate the live map.');
      return;
    }
    window.initRealEarthMap = initMap;
    const script = document.createElement('script');
    script.src = 'https://maps.googleapis.com/maps/api/js?key=' + encodeURIComponent(key) + '&callback=initRealEarthMap&v=weekly';
    script.async = true; script.defer = true;
    script.onerror = () => setStatus('Google Maps could not load. Check the API key, enabled APIs, billing, and allowed referrers.');
    document.head.appendChild(script);
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
  loadGoogleMaps();
})();
