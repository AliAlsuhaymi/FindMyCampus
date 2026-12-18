// Anas Ibrahim Azib (2339571): map location feature for found reports.
// MapView (Leaflet map + blue pin), LocationPicker (search / my location / tap the map)
// and MapField (the form field above the description). No API key or login is needed.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPinned, LocateFixed, Search, Pencil, Trash2, Loader2 } from 'lucide-react';
import { Modal } from './UI';
import { CAMPUS_CENTER } from '../utils/items';
// OpenStreetMap tiles and Nominatim search are free and need no API key or account.
const TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>';
const SEARCH_URL = 'https://nominatim.openstreetmap.org/search';
const PIN_ZOOM = 17;
const pinIcon = L.divIcon({
  className: 'map-pin',
  html: '<svg viewBox="0 0 32 42" width="32" height="42" aria-hidden="true"><path d="M16 1.5C8 1.5 1.5 7.9 1.5 15.8 1.5 26.6 16 40.5 16 40.5s14.5-13.9 14.5-24.7C30.5 7.9 24 1.5 16 1.5z" fill="#245ddd" stroke="#fff" stroke-width="2.5"/><circle cx="16" cy="15.6" r="5.6" fill="#fff"/></svg>',
  iconSize: [32, 42],
  iconAnchor: [16, 41]
});
const round = n => Math.round(n * 1e6) / 1e6;
const toCoords = ({ lat, lng }) => ({ lat: round(lat), lng: round(lng) });
// One Leaflet map with an optional blue pin. With onPick, a tap places the pin and it can be dragged.
// `view` recenters the map (search result, current location); placing a pin by hand does not.
export function MapView({ position, view, onPick, interactive = true }) {
  const box = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const pick = useRef(onPick);
  pick.current = onPick;
  useEffect(() => {
    const m = L.map(box.current, {
      center: position || CAMPUS_CENTER,
      zoom: position ? PIN_ZOOM : 16,
      zoomControl: interactive,
      dragging: interactive,
      touchZoom: interactive,
      scrollWheelZoom: interactive,
      doubleClickZoom: interactive,
      boxZoom: interactive,
      keyboard: interactive
    });
    L.tileLayer(TILES, { maxZoom: 19, attribution: ATTRIBUTION }).addTo(m);
    m.on('click', e => pick.current?.(toCoords(e.latlng)));
    map.current = m;
    // The map may mount inside a dialog that is not open yet; redraw once it has a size.
    const observer = new ResizeObserver(() => m.invalidateSize());
    observer.observe(box.current);
    return () => {
      observer.disconnect();
      m.remove();
      map.current = null;
      marker.current = null;
    };
    // The map is created once; position and view changes are handled below.
  }, []);
  useEffect(() => {
    const m = map.current;
    if (!position) {
      marker.current?.remove();
      marker.current = null;
    } else if (marker.current) marker.current.setLatLng(position);
    else {
      marker.current = L.marker(position, {
        icon: pinIcon,
        draggable: !!pick.current,
        keyboard: false
      }).addTo(m);
      marker.current.on('dragend', e => pick.current?.(toCoords(e.target.getLatLng())));
    }
  }, [position?.lat, position?.lng]);
  useEffect(() => {
    if (view) map.current.setView(view, view.zoom || PIN_ZOOM);
  }, [view]);
  return <div ref={box} className="map-view" dir="ltr" />;
}
// Popup for choosing the place: search, use the device location, or tap the map.
export function LocationPicker({ initial, onConfirm, onClose }) {
  const [position, setPosition] = useState(initial || null);
  const [view, setView] = useState(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  function goTo(coords, zoom = PIN_ZOOM) {
    setPosition(coords);
    setView({ ...coords, zoom });
    setResults([]);
    setError('');
  }
  async function search() {
    if (!query.trim() || busy) return;
    setBusy('search');
    setError('');
    const { lat, lng } = CAMPUS_CENTER;
    const params = new URLSearchParams({
      q: query.trim(),
      format: 'jsonv2',
      limit: '5',
      'accept-language': 'ar',
      // Prefer places near the campus without excluding the rest.
      viewbox: [lng - 0.25, lat + 0.25, lng + 0.25, lat - 0.25].join(',')
    });
    try {
      const response = await fetch(SEARCH_URL + '?' + params);
      if (!response.ok) throw Error();
      const data = await response.json();
      setResults(data);
      if (!data.length) setError('لم يتم العثور على نتائج. جرّب اسمًا آخر أو اضغط على الخريطة.');
    } catch {
      setError('تعذر البحث الآن. حدد المكان بالضغط على الخريطة.');
    } finally {
      setBusy('');
    }
  }
  function locate() {
    if (!navigator.geolocation) return setError('المتصفح لا يدعم تحديد الموقع.');
    setBusy('locate');
    setError('');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        goTo(toCoords({ lat: coords.latitude, lng: coords.longitude }), 18);
        setBusy('');
      },
      () => {
        setError('تعذر الوصول إلى موقعك. اسمح للمتصفح بالوصول إليه أو حدد المكان يدويًا.');
        setBusy('');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }
  return (
    <Modal title="تحديد موقع الغرض" onClose={onClose} className="map-modal">
      <div className="map-search">
        <Search size={18} />
        <input
          aria-label="ابحث عن مكان"
          placeholder="ابحث عن مكان، مثل: المكتبة المركزية"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault();
              search();
            }
          }}
        />
        <button type="button" className="button primary small" onClick={search} disabled={!!busy}>
          {busy === 'search' ? <Loader2 size={15} className="spin" /> : 'بحث'}
        </button>
      </div>
      {results.length > 0 && (
        <ul className="map-results">
          {results.map(r => (
            <li key={r.place_id}>
              <button type="button" onClick={() => goTo(toCoords({ lat: +r.lat, lng: +r.lon }))}>
                {r.display_name}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="map-frame">
        <MapView
          position={position}
          view={view}
          onPick={coords => {
            setPosition(coords);
            setError('');
          }}
        />
        {!position && <span className="map-hint">اضغط على الخريطة لوضع الدبوس</span>}
        <button type="button" className="button white small map-corner" onClick={locate} disabled={!!busy}>
          {busy === 'locate' ? <Loader2 size={15} className="spin" /> : <LocateFixed size={15} />}
          موقعي الحالي
        </button>
      </div>
      <p className={error ? 'error map-note' : 'muted map-note'} role={error ? 'alert' : undefined}>
        {error || 'يمكنك سحب الدبوس لتعديل المكان بدقة.'}
      </p>
      <div className="actions">
        <button
          type="button"
          className="button primary"
          disabled={!position}
          onClick={() => onConfirm(position)}
        >
          تأكيد الموقع
        </button>
        <button type="button" className="button outline" onClick={onClose}>
          إلغاء
        </button>
      </div>
    </Modal>
  );
}
// Form field: a button before a place is chosen, then a map preview with the blue pin.
export function MapField({ value, onChange, error }) {
  const [picking, setPicking] = useState(false);
  return (
    <div className="map-field" role="group" aria-labelledby="map-field-label">
      <span id="map-field-label">
        موقع الغرض على الخريطة <small className="muted">(اختياري)</small>
      </span>
      {value ? (
        <div className="map-box">
          <MapView position={value} interactive={false} />
          <div className="map-box-actions">
            <button type="button" className="button white small" onClick={() => setPicking(true)}>
              <Pencil size={14} /> تغيير الموقع
            </button>
            <button type="button" className="button white small remove" onClick={() => onChange(null)}>
              <Trash2 size={14} /> إزالة
            </button>
          </div>
        </div>
      ) : (
        <div className="map-box empty">
          <button type="button" className="map-add" onClick={() => setPicking(true)}>
            <span className="map-add-icon">
              <MapPinned size={22} />
            </span>
            <span>
              <strong>تحديد الموقع على الخريطة</strong>
              <small>ساعد صاحب الغرض في الوصول إلى المكان بدقة</small>
            </span>
          </button>
        </div>
      )}
      <span className="error">{error}</span>
      {/* Rendered outside the report form so its buttons and Enter key never submit it. */}
      {picking &&
        createPortal(
          <LocationPicker
            initial={value}
            onClose={() => setPicking(false)}
            onConfirm={coords => {
              onChange(coords);
              setPicking(false);
            }}
          />,
          document.body
        )}
    </div>
  );
}
