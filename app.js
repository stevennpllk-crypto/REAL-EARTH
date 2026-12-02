(() => {
  const status=document.getElementById('map-status');
  const setStatus=m=>{if(status)status.textContent=m;};
  const title=document.getElementById('place-title'),description=document.getElementById('place-description');
  const latitude=document.getElementById('latitude'),longitude=document.getElementById('longitude');
  const attribution=document.getElementById('map-attribution');
  let map,marker,tilted=false;
  function updatePlace(name,detail,lat,lng){title.textContent=name;description.textContent=detail;latitude.textContent=Number(lat).toFixed(5)+'°';longitude.textContent=Number(lng).toFixed(5)+'°';}
  function showPoint(lng,lat,name,detail,zoom){map.flyTo({center:[lng,lat],zoom:zoom||Math.max(map.getZoom(),8),speed:.8});if(marker)marker.remove();marker=new maplibregl.Marker({color:'#55c5ff'}).setLngLat([lng,lat]).addTo(map);updatePlace(name,detail,lat,lng);}
  function setLayer(layer){
    const visibility=(id,visible)=>{if(map.getLayer(id))map.setLayoutProperty(id,'visibility',visible?'visible':'none');};
    visibility('osm-base',layer==='roadmap');visibility('satellite-overlay',layer==='satellite');visibility('relief-overlay',layer==='terrain');
    document.querySelectorAll('[data-map-type]').forEach(b=>b.classList.toggle('active',b.dataset.mapType===layer));
    attribution.textContent=layer==='satellite'?'© OpenStreetMap contributors · Imagery © Esri':layer==='terrain'?'© OpenStreetMap contributors · Relief © OpenTopoMap':'© OpenStreetMap contributors';
  }
  async function searchPlace(query){
    setStatus('Searching for '+query+'…');
    try{
      const url='https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q='+encodeURIComponent(query);
      const response=await fetch(url,{headers:{'Accept':'application/json'}});
      if(!response.ok)throw new Error('Search service returned '+response.status);
      const results=await response.json();
      if(!results.length){setStatus('No place found. Try a more specific name.');return;}
      const p=results[0];showPoint(Number(p.lon),Number(p.lat),p.name||query,p.display_name,12);setStatus('Place found');
    }catch(e){setStatus('Search is temporarily unavailable. Try again shortly.');}
  }
  function init(){
    if(!window.maplibregl){setStatus('Map engine failed to load. Check your connection and reload.');return;}
    try{
      map=new maplibregl.Map({container:'map',center:[10.5,35.5],zoom:1.7,minZoom:1,maxZoom:19,projection:'globe',attributionControl:false,cooperativeGestures:false,
        style:{version:8,sources:{osm:{type:'raster',tiles:['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],tileSize:256,maxzoom:19,attribution:'© OpenStreetMap contributors'}},
          layers:[{id:'background',type:'background',paint:{'background-color':'#071522'}},{id:'osm-base',type:'raster',source:'osm',layout:{visibility:'none'}}]}});
      map.addControl(new maplibregl.NavigationControl({showCompass:true,showZoom:false}),'top-right');
      map.addControl(new maplibregl.ScaleControl({maxWidth:110,unit:'metric'}),'bottom-right');
      map.on('load',()=>{
        map.addSource('esri-imagery',{type:'raster',tiles:['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],tileSize:256,maxzoom:19,attribution:'Imagery © Esri and contributors'});
        map.addLayer({id:'satellite-overlay',type:'raster',source:'esri-imagery',layout:{visibility:'visible'}});
        map.addSource('opentopo',{type:'raster',tiles:['https://tile.opentopomap.org/{z}/{x}/{y}.png'],tileSize:256,maxzoom:17,attribution:'© OpenStreetMap contributors, SRTM | © OpenTopoMap'});
        map.addLayer({id:'relief-overlay',type:'raster',source:'opentopo',layout:{visibility:'none'}});
        document.getElementById('map').classList.add('is-ready');setLayer('satellite');setStatus('Map ready · drag to explore the globe');
      });
      map.on('click',e=>{const{lng,lat}=e.lngLat;if(marker)marker.remove();marker=new maplibregl.Marker({color:'#55c5ff'}).setLngLat([lng,lat]).addTo(map);updatePlace('Selected location','Coordinates selected directly on the map.',lat,lng);});
      map.on('error',e=>{if(e&&e.error)setStatus('A map tile could not load. Other map areas may still work.');});
      document.querySelectorAll('[data-map-type]').forEach(b=>b.addEventListener('click',()=>setLayer(b.dataset.mapType)));
      document.getElementById('zoom-in').addEventListener('click',()=>map.zoomIn());
      document.getElementById('zoom-out').addEventListener('click',()=>map.zoomOut());
      document.getElementById('tilt-btn').addEventListener('click',()=>{tilted=!tilted;map.easeTo({pitch:tilted?55:0,bearing:tilted?-18:0,duration:700});map.setProjection({type:'globe'});});
      document.getElementById('search-form').addEventListener('submit',e=>{e.preventDefault();const q=document.getElementById('place-search').value.trim();if(q)searchPlace(q);});
      document.getElementById('locate-btn').addEventListener('click',()=>{
        if(!navigator.geolocation){setStatus('Location is not supported by this browser.');return;}
        setStatus('Waiting for location permission…');
        navigator.geolocation.getCurrentPosition(p=>{const lat=p.coords.latitude,lng=p.coords.longitude;showPoint(lng,lat,'Your location','Device location provided by your browser.',13);setStatus('Location found');},()=>setStatus('Location permission denied or unavailable.'),{enableHighAccuracy:true,timeout:12000});
      });
      window.REAL_EARTH_MAP=map;
    }catch(e){setStatus('Could not initialize the map. This browser may not support WebGL.');}
  }
  if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
  init();
})();