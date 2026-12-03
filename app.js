(() => {
 const status=document.getElementById('map-status'),setStatus=m=>{if(status)status.textContent=m;};
 const title=document.getElementById('place-title'),description=document.getElementById('place-description'),latitude=document.getElementById('latitude'),longitude=document.getElementById('longitude'),attribution=document.getElementById('map-attribution');
 let map,marker,geocoder,tilted=false;
 function updatePlace(name,detail,lat,lng){title.textContent=name;description.textContent=detail;latitude.textContent=Number(lat).toFixed(5)+'°';longitude.textContent=Number(lng).toFixed(5)+'°';}
 function showPoint(lat,lng,name,detail,zoom){const p={lat:Number(lat),lng:Number(lng)};map.panTo(p);if(zoom)map.setZoom(zoom);if(marker)marker.setMap(null);marker=new google.maps.Marker({position:p,map,title:name});updatePlace(name,detail,p.lat,p.lng);}
 function initRealEarthMap(){
  try{
   map=new google.maps.Map(document.getElementById('map'),{center:{lat:20,lng:0},zoom:2,minZoom:2,maxZoom:21,mapTypeId:'satellite',mapTypeControl:true,mapTypeControlOptions:{position:google.maps.ControlPosition.TOP_RIGHT,style:google.maps.MapTypeControlStyle.HORIZONTAL_BAR,mapTypeIds:['roadmap','satellite','terrain','hybrid']},streetViewControl:true,fullscreenControl:true,zoomControl:false,gestureHandling:'greedy',keyboardShortcuts:true,tilt:0});
   geocoder=new google.maps.Geocoder();
   map.addListener('click',e=>{const p=e.latLng;if(marker)marker.setMap(null);marker=new google.maps.Marker({position:p,map});updatePlace('Selected location','Coordinates selected directly on Google Maps.',p.lat(),p.lng());});
   map.addListener('maptypeid_changed',()=>{const t=map.getMapTypeId();attribution.textContent='Map imagery and data © Google';document.querySelectorAll('[data-map-type]').forEach(b=>b.classList.toggle('active',(b.dataset.mapType==='satellite'&&(t==='satellite'||t==='hybrid'))||(b.dataset.mapType==='roadmap'&&t==='roadmap')||(b.dataset.mapType==='terrain'&&t==='terrain')));});
   document.querySelectorAll('[data-map-type]').forEach(b=>b.addEventListener('click',()=>map.setMapTypeId(b.dataset.mapType)));
   document.getElementById('zoom-in').addEventListener('click',()=>map.setZoom(Math.min(21,(map.getZoom()||2)+1)));
   document.getElementById('zoom-out').addEventListener('click',()=>map.setZoom(Math.max(2,(map.getZoom()||2)-1)));
   document.getElementById('tilt-btn').addEventListener('click',()=>{tilted=!tilted;map.setTilt(tilted?45:0);setStatus(tilted?'3D perspective requested; coverage depends on location.':'Top-down map view.');});
   document.getElementById('search-form').addEventListener('submit',e=>{e.preventDefault();const q=document.getElementById('place-search').value.trim();if(!q)return;setStatus('Searching Google Maps…');geocoder.geocode({address:q},(results,s)=>{if(s==='OK'&&results&&results[0]){const r=results[0],p=r.geometry.location;showPoint(p.lat(),p.lng(),r.formatted_address,'Place found using Google Maps.',13);setStatus('Place found');}else setStatus('No result found. Check place name and API access.');});});
   document.getElementById('locate-btn').addEventListener('click',()=>{if(!navigator.geolocation){setStatus('Location is not supported by this browser.');return;}setStatus('Waiting for location permission…');navigator.geolocation.getCurrentPosition(p=>{showPoint(p.coords.latitude,p.coords.longitude,'Your location','Device location provided by your browser.',14);setStatus('Location found');},()=>setStatus('Location permission denied or unavailable.'),{enableHighAccuracy:true,timeout:12000});});
   document.getElementById('map').classList.add('is-ready');attribution.textContent='Map imagery and data © Google';setStatus('Google Maps ready · explore the planet');window.REAL_EARTH_MAP=map;
  }catch(e){setStatus('Google Maps initialization failed. Check API access and browser console.');}
 }
 window.gm_authFailure=()=>setStatus('Google rejected this key. Check API restrictions, enabled APIs and billing configuration.');
 if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
 const key=window.REAL_EARTH_CONFIG&&window.REAL_EARTH_CONFIG.GOOGLE_MAPS_API_KEY;
 if(!key||key==='YOUR_GOOGLE_MAPS_API_KEY'){setStatus('Google Maps key is not configured. Add a restricted browser key to app-config.js or the deployment secret.');return;}
 const script=document.createElement('script');script.src='https://maps.googleapis.com/maps/api/js?key='+encodeURIComponent(key)+'&callback=initRealEarthMap&loading=async&v=weekly';script.async=true;script.defer=true;window.initRealEarthMap=initRealEarthMap;script.onerror=()=>setStatus('Google Maps could not load. Check key and internet connection.');document.head.appendChild(script);
})();