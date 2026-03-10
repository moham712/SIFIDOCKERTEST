import React, { useState, useRef, useEffect } from 'react';
import ProfileSidebar from '../components/ProfileSidebar';

const CATEGORIES = [
  'Roman Heritage',
  'Numidian Heritage',
  'Amazigh Heritage',
  'Ottoman Architecture',
  'Colonial Era',
  'Islamic Heritage',
  'Prehistoric Sites',
  'Byzantine Period',
];

/* ── Error message component ── */
function FieldError({ message }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
      <span>⚠</span> {message}
    </p>
  );
}

/* ── Leaflet Map Modal ── */
function MapPicker({ onConfirm, onClose, initialPin }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const [pin, setPin] = useState(initialPin || null);
  const [search, setSearch] = useState('');
  const [searchError, setSearchError] = useState('');

  useEffect(() => {
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    const initMap = (L) => {
      if (mapInstanceRef.current || !mapRef.current) return;
      const center = initialPin ? [initialPin.lat, initialPin.lng] : [28.0339, 1.6596];
      const zoom = initialPin ? 13 : 5;
      const map = L.map(mapRef.current, { zoomControl: true }).setView(center, zoom);
      mapInstanceRef.current = map;
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
      }).addTo(map);
      const pinIcon = L.divIcon({
        className: '',
        html: `<div style="width:26px;height:26px;background:#B86A3C;border:3px solid white;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 8px rgba(0,0,0,0.35)"></div>`,
        iconSize: [26, 26], iconAnchor: [13, 26],
      });
      if (initialPin) markerRef.current = L.marker([initialPin.lat, initialPin.lng], { icon: pinIcon }).addTo(map);
      map.on('click', (e) => {
        const { lat, lng } = e.latlng;
        const rounded = { lat: parseFloat(lat.toFixed(5)), lng: parseFloat(lng.toFixed(5)) };
        setPin(rounded);
        if (markerRef.current) markerRef.current.remove();
        markerRef.current = L.marker([lat, lng], { icon: pinIcon }).addTo(map);
      });
    };

    if (window.L) initMap(window.L);
    else {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = () => initMap(window.L);
      document.head.appendChild(script);
    }
    return () => { if (mapInstanceRef.current) { mapInstanceRef.current.remove(); mapInstanceRef.current = null; } };
  }, []);

  // Simple search using Nominatim API
  const handleSearch = async (e) => {
    e.preventDefault();
    setSearchError('');
    if (!search.trim()) return;
    try {
      const resp = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(search)}`);
      const data = await resp.json();
      if (data.length === 0) {
        setSearchError('No results found.');
        return;
      }
      const { lat, lon } = data[0];
      setPin({ lat: parseFloat(lat), lng: parseFloat(lon) });
      if (mapInstanceRef.current) {
        mapInstanceRef.current.setView([lat, lon], 13);
        if (markerRef.current) markerRef.current.remove();
        const L = window.L;
        const pinIcon = L.divIcon({
          className: '',
          html: `<div style="width:26px;height:26px;background:#B86A3C;border:3px solid white;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 8px rgba(0,0,0,0.35)"></div>`,
          iconSize: [26, 26], iconAnchor: [13, 26],
        });
        markerRef.current = L.marker([lat, lon], { icon: pinIcon }).addTo(mapInstanceRef.current);
      }
    } catch {
      setSearchError('Search failed. Try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E6D3A3]">
          <div>
            <h3 className="font-semibold text-[#1A1A1A] text-base">Pin Location on Map</h3>
            <p className="text-xs text-[#9A8A76] mt-0.5">Click anywhere or search for a place to drop a pin</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-[#9A8A76] hover:text-[#2A2A2A] hover:bg-[#F0EAE0] transition-colors text-lg">✕</button>
        </div>
        <form onSubmit={handleSearch} className="flex items-center gap-2 px-5 py-3 border-b border-[#E6D3A3] bg-[#FAF8F3]">
          <input type="text" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search for a place or monument..."
            className="flex-1 px-3 py-2 rounded-lg border border-[#E0D5C5] text-sm focus:outline-none focus:ring-2 focus:ring-[#B86A3C]/30" />
          <button type="submit" className="px-4 py-2 rounded-lg bg-[#B86A3C] text-white font-medium text-sm hover:bg-[#A05A30]">Search</button>
          {searchError && <span className="text-xs text-red-500 ml-2">{searchError}</span>}
        </form>
        <div ref={mapRef} style={{ height: '380px', width: '100%' }} />
        <div className="flex items-center justify-between px-5 py-4 border-t border-[#E6D3A3] bg-[#FAF8F3]">
          <div className="text-sm">
            {pin ? <span className="text-[#2A2A2A]">📍 <span className="font-mono text-xs">{pin.lat}, {pin.lng}</span></span>
              : <span className="text-[#9A8A76]">No location selected yet</span>}
          </div>
          <div className="flex gap-2">
            <button onClick={onClose} className="px-4 py-2 rounded-xl text-sm font-medium text-[#7A6A5A] hover:bg-[#E6D3A3]/40 transition-colors">Cancel</button>
            <button onClick={() => pin && onConfirm(pin)} disabled={!pin}
              className="px-5 py-2 rounded-xl text-sm font-semibold bg-[#B86A3C] text-white hover:bg-[#A05A30] transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
              Confirm Location
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Photo Grid ── */
function PhotoGrid({ photos, onAdd, onRemove, error }) {
  const MAX = 5;

  const handleFiles = (e) => {
    const files = Array.from(e.target.files);
    const remaining = MAX - photos.length;
    files.slice(0, remaining).forEach((file) => {
      onAdd({ url: URL.createObjectURL(file), file });
    });
    e.target.value = '';
  };

  return (
    <div>
      <div className={`flex flex-wrap gap-3 p-3 rounded-xl border-2 transition-all ${error ? 'border-red-300 bg-red-50/30' : 'border-transparent'}`}>
        {photos.map((p, i) => (
          <div key={i} className="relative w-36 h-28 rounded-2xl overflow-hidden group">
            <img src={p.url} alt="" className="w-full h-full object-cover" />
            <button type="button" onClick={() => onRemove(i)}
              className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 text-white text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">✕</button>
          </div>
        ))}
        {photos.length < MAX && (
          <label className={`w-36 h-28 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-1 transition-colors bg-white/50 cursor-pointer ${
            error ? 'border-red-400 text-red-400' : 'border-[#C8B89A] text-[#9A8A76] hover:border-[#B86A3C] hover:text-[#B86A3C]'
          }`}>
            <input type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} />
            <span className="text-2xl leading-none">+</span>
            <span className="text-xs font-medium">Add photo</span>
            <span className="text-[10px] text-[#B8A898]">{photos.length}/{MAX}</span>
          </label>
        )}
        {photos.length === MAX && (
          <div className="flex items-center gap-2 text-xs text-[#9A8A76] px-2">
            <span>✓</span> Maximum 5 photos reached
          </div>
        )}
      </div>
      <FieldError message={error} />
    </div>
  );
}

/* ── Tags Input ── */
function TagsInput({ tags, setTags }) {
  const [input, setInput] = useState('');
  const addTag = (val) => {
    const trimmed = val.trim();
    if (trimmed && !tags.includes(trimmed)) setTags((prev) => [...prev, trimmed]);
    setInput('');
  };
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(input); }
    else if (e.key === 'Backspace' && !input && tags.length > 0) setTags((prev) => prev.slice(0, -1));
  };
  return (
    <div className="min-h-[48px] flex flex-wrap gap-2 items-center bg-white border border-[#E0D5C5] rounded-xl px-3 py-2 focus-within:ring-2 focus-within:ring-[#B86A3C]/30 focus-within:border-[#B86A3C] transition-all">
      {tags.map((tag) => (
        <span key={tag} className="flex items-center gap-1 bg-[#F5EFE6] text-[#7A5A3A] text-xs font-medium px-3 py-1 rounded-full">
          {tag}
          <button type="button" onClick={() => setTags((prev) => prev.filter((t) => t !== tag))} className="text-[#9A7A5A] hover:text-[#B86A3C] leading-none">✕</button>
        </span>
      ))}
      <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown} onBlur={() => addTag(input)}
        placeholder={tags.length === 0 ? 'Type and press enter to add tags...' : ''}
        className="flex-1 min-w-[140px] text-sm text-[#2A2A2A] placeholder-[#B8A898] outline-none bg-transparent" />
    </div>
  );
}

/* ── Standard Form ── */
function StandardForm() {
  const [category, setCategory] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState([]);
  const [tags, setTags] = useState([]);
  const [pinnedLocation, setPinnedLocation] = useState(null);
  const [mapOpen, setMapOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const addPhoto = (p) => setPhotos((prev) => [...prev, p]);
  const removePhoto = (i) => setPhotos((prev) => prev.filter((_, idx) => idx !== i));

  const validate = () => {
    const e = {};
    if (!category) e.category = 'Please select a heritage category';
    if (!title.trim()) e.title = 'Title is required';
    else if (title.trim().length < 3) e.title = 'Title must be at least 3 characters';
    if (photos.length === 0) e.photos = 'At least 1 photo is required';
    if (photos.length > 5) e.photos = 'Maximum 5 photos allowed';
    if (!description.trim()) e.description = 'Description is required';
    else if (description.trim().length < 20) e.description = 'Description must be at least 20 characters';
    if (!pinnedLocation) e.location = 'Please pin the monument location on the map';
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      try {
        setIsLoading(true);
        const formData = new FormData();
        formData.append('category', category);
        formData.append('title', title.trim());
        formData.append('description', description.trim());
        formData.append('tags', JSON.stringify(tags));
        formData.append('latitude', String(pinnedLocation.lat));
        formData.append('longitude', String(pinnedLocation.lng));
        photos.forEach((photo) => formData.append('photos', photo.file));
        const apiBase = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '');
        const response = await fetch(`${apiBase}/api/contributions`, { method: 'POST', body: formData });
        if (response.ok) {
          setSubmitted(true);
        } else {
          setErrors((prev) => ({ ...prev, submit: 'Server error, please try again.' }));
        }
      } catch (err) {
        console.error('Failed to submit:', err);
        setErrors((prev) => ({ ...prev, submit: 'Network error, please check your connection.' }));
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-3xl mb-4">✓</div>
        <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Discovery Published!</h3>
        <p className="text-sm text-[#7A6A5A] mb-6">Your heritage post has been shared with the community.</p>
        <button onClick={() => { setSubmitted(false); setCategory(''); setTitle(''); setDescription(''); setPhotos([]); setTags([]); setPinnedLocation(null); setErrors({}); }}
          className="px-6 py-2.5 rounded-xl bg-[#B86A3C] text-white font-semibold text-sm hover:bg-[#A05A30] transition-colors">
          Share Another Discovery
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {mapOpen && (
        <MapPicker initialPin={pinnedLocation}
          onConfirm={(loc) => { setPinnedLocation(loc); setMapOpen(false); setErrors((prev) => ({ ...prev, location: '' })); }}
          onClose={() => setMapOpen(false)} />
      )}

      {/* Category + Title */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-bold tracking-widest text-[#7A6A5A] uppercase mb-1.5">
            Heritage Category <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <select value={category} onChange={(e) => setCategory(e.target.value)}
              className={`w-full appearance-none bg-white border rounded-xl px-4 py-3 text-sm text-[#2A2A2A] focus:outline-none focus:ring-2 transition-all ${
                errors.category ? 'border-red-400 focus:ring-red-400/30' : 'border-[#E0D5C5] focus:ring-[#B86A3C]/30 focus:border-[#B86A3C]'
              }`}>
              <option value="">Select category...</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#9A8A76]">▾</span>
          </div>
          <FieldError message={errors.category} />
        </div>
        <div>
          <label className="block text-[10px] font-bold tracking-widest text-[#7A6A5A] uppercase mb-1.5">
            Title of Discovery <span className="text-red-400">*</span>
          </label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. The Ruins of Timgad"
            className={`w-full bg-white border rounded-xl px-4 py-3 text-sm text-[#2A2A2A] placeholder-[#B8A898] focus:outline-none focus:ring-2 transition-all ${
              errors.title ? 'border-red-400 focus:ring-red-400/30' : 'border-[#E0D5C5] focus:ring-[#B86A3C]/30 focus:border-[#B86A3C]'
            }`} />
          <FieldError message={errors.title} />
        </div>
      </div>

      {/* Photos */}
      <div>
        <label className="block text-[10px] font-bold tracking-widest text-[#7A6A5A] uppercase mb-3">
          Photos <span className="text-red-400">*</span> <span className="normal-case font-normal text-[#9A8A76]">(1–5 photos)</span>
        </label>
        <PhotoGrid photos={photos} onAdd={addPhoto} onRemove={removePhoto} error={errors.photos} />
      </div>

      {/* Description */}
      <div>
        <label className="block text-base font-semibold text-[#2A2A2A] mb-2">
          Description <span className="text-red-400 text-sm">*</span>
        </label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the historical significance, architectural details, and current condition of the site..."
          rows={5} className={`w-full bg-white border rounded-xl px-4 py-3 text-sm text-[#2A2A2A] placeholder-[#B8A898] focus:outline-none focus:ring-2 transition-all resize-none ${
            errors.description ? 'border-red-400 focus:ring-red-400/30' : 'border-[#E0D5C5] focus:ring-[#B86A3C]/30 focus:border-[#B86A3C]'
          }`} />
        <div className="flex items-center justify-between mt-1">
          <FieldError message={errors.description} />
          <span className={`text-xs ml-auto ${description.length < 20 ? 'text-[#B8A898]' : 'text-green-500'}`}>
            {description.length} / 20 min
          </span>
        </div>
      </div>

      {/* Tags + Location */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-bold tracking-widest text-[#7A6A5A] uppercase mb-1.5">Tags</label>
          <TagsInput tags={tags} setTags={setTags} />
        </div>
        <div>
          <label className="block text-[10px] font-bold tracking-widest text-[#7A6A5A] uppercase mb-1.5">
            Location <span className="text-red-400">*</span>
          </label>
          <button type="button" onClick={() => setMapOpen(true)}
            className={`w-full h-[48px] rounded-xl flex items-center justify-center gap-2 text-sm font-medium border-2 border-dashed transition-all ${
              errors.location ? 'border-red-400 bg-red-50 text-red-500'
              : pinnedLocation ? 'bg-[#B86A3C]/10 border-[#B86A3C] text-[#B86A3C]'
              : 'bg-[#F5F0E8] border-[#C8B89A] text-[#7A6A5A] hover:border-[#B86A3C] hover:text-[#B86A3C]'
            }`}>
            <span>📍</span>
            {pinnedLocation
              ? <span className="font-mono text-xs">{pinnedLocation.lat}, {pinnedLocation.lng}</span>
              : 'Pin Location on Map'}
          </button>
          <FieldError message={errors.location} />
        </div>
      </div>

      {/* Submit */}
      <div className="flex items-center justify-between pt-2">
        <div>
          {Object.keys(errors).filter(k => k !== 'submit').length > 0 && (
            <p className="text-xs text-red-500">Please fix the errors above before submitting.</p>
          )}
          {errors.submit && <p className="text-xs text-red-500">{errors.submit}</p>}
        </div>
        <div className="flex items-center gap-3 ml-auto">
          <button type="button" className="px-6 py-2.5 rounded-xl text-sm font-medium text-[#7A6A5A] hover:bg-[#F0EAE0] transition-colors">
            Cancel
          </button>
          <button type="button" onClick={handleSubmit} disabled={isLoading}
            className="flex items-center gap-2 bg-[#B86A3C] hover:bg-[#A05A30] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition-colors shadow-sm">
            {isLoading ? <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span> Submitting...</> : <>Publish <span>→</span></>}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Danger Form ── */
function DangerForm() {
  const [monument, setMonument] = useState('');
  const [category, setCategory] = useState('');
  const [danger, setDanger] = useState('');
  const [urgency, setUrgency] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState([]);
  const [tags, setTags] = useState([]);
  const [pinnedLocation, setPinnedLocation] = useState(null);
  const [mapOpen, setMapOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const addPhoto = (p) => setPhotos((prev) => [...prev, p]);
  const removePhoto = (i) => setPhotos((prev) => prev.filter((_, idx) => idx !== i));

  const urgencyLevels = [
    { value: 'low', label: 'Low', color: 'bg-green-100 text-green-700 border-green-200' },
    { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
    { value: 'high', label: 'High', color: 'bg-orange-100 text-orange-700 border-orange-200' },
    { value: 'critical', label: 'Critical', color: 'bg-red-100 text-red-700 border-red-200' },
  ];

  const validate = () => {
    const e = {};
    if (!category) e.category = 'Please select a heritage category';
    if (!monument.trim()) e.monument = 'Monument name is required';
    else if (monument.trim().length < 3) e.monument = 'Name must be at least 3 characters';
    if (photos.length === 0) e.photos = 'At least 1 photo of the damage is required';
    if (photos.length > 5) e.photos = 'Maximum 5 photos allowed';
    if (!description.trim()) e.description = 'Description is required';
    else if (description.trim().length < 20) e.description = 'Description must be at least 20 characters';
    if (!pinnedLocation) e.location = 'Please pin the monument location on the map';
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      try {
        setIsLoading(true);
        const formData = new FormData();
        formData.append('category', category);
        formData.append('title', monument.trim());
        formData.append('description', description.trim());
        formData.append('nature_of_danger', danger.trim());
        formData.append('urgency', urgency);
        formData.append('tags', JSON.stringify(tags));
        formData.append('latitude', String(pinnedLocation.lat));
        formData.append('longitude', String(pinnedLocation.lng));
        photos.forEach((photo) => formData.append('photos', photo.file));
        const apiBase = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '');
        const response = await fetch(`${apiBase}/api/alerts`, { method: 'POST', body: formData });
        if (response.ok) {
          setSubmitted(true);
        } else {
          setErrors((prev) => ({ ...prev, submit: 'Server error, please try again.' }));
        }
      } catch (err) {
        console.error('Failed to submit:', err);
        setErrors((prev) => ({ ...prev, submit: 'Network error, please check your connection.' }));
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-3xl mb-4">✓</div>
        <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Alert Submitted!</h3>
        <p className="text-sm text-[#7A6A5A] mb-6">Your danger report will be reviewed by our moderation team.</p>
        <button onClick={() => { setSubmitted(false); setMonument(''); setCategory(''); setDanger(''); setUrgency(''); setDescription(''); setPhotos([]); setTags([]); setPinnedLocation(null); setErrors({}); }}
          className="px-6 py-2.5 rounded-xl bg-amber-600 text-white font-semibold text-sm hover:bg-amber-700 transition-colors">
          Report Another Monument
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {mapOpen && (
        <MapPicker initialPin={pinnedLocation}
          onConfirm={(loc) => { setPinnedLocation(loc); setMapOpen(false); setErrors((prev) => ({ ...prev, location: '' })); }}
          onClose={() => setMapOpen(false)} />
      )}

      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex items-start gap-3">
        <span className="text-amber-500 text-lg mt-0.5">⚠</span>
        <p className="text-sm text-amber-800">Use this form to report monuments at risk. Your report will be reviewed by our moderation team.</p>
      </div>

      {/* Category + Monument Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[10px] font-bold tracking-widest text-[#7A6A5A] uppercase mb-1.5">
            Heritage Category <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <select value={category} onChange={(e) => setCategory(e.target.value)}
              className={`w-full appearance-none bg-white border rounded-xl px-4 py-3 text-sm text-[#2A2A2A] focus:outline-none focus:ring-2 transition-all ${
                errors.category ? 'border-red-400 focus:ring-red-400/30' : 'border-[#E0D5C5] focus:ring-amber-400/30 focus:border-amber-400'
              }`}>
              <option value="">Select category...</option>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#9A8A76]">▾</span>
          </div>
          <FieldError message={errors.category} />
        </div>
        <div>
          <label className="block text-[10px] font-bold tracking-widest text-[#7A6A5A] uppercase mb-1.5">
            Monument Name <span className="text-red-400">*</span>
          </label>
          <input type="text" value={monument} onChange={(e) => setMonument(e.target.value)} placeholder="Name of the monument"
            className={`w-full bg-white border rounded-xl px-4 py-3 text-sm text-[#2A2A2A] placeholder-[#B8A898] focus:outline-none focus:ring-2 transition-all ${
              errors.monument ? 'border-red-400 focus:ring-red-400/30' : 'border-[#E0D5C5] focus:ring-amber-400/30 focus:border-amber-400'
            }`} />
          <FieldError message={errors.monument} />
        </div>
      </div>

      {/* Location */}
      <div>
        <label className="block text-[10px] font-bold tracking-widest text-[#7A6A5A] uppercase mb-1.5">
          Location <span className="text-red-400">*</span>
        </label>
        <button type="button" onClick={() => setMapOpen(true)}
          className={`w-full h-[48px] rounded-xl flex items-center justify-center gap-2 text-sm font-medium border-2 border-dashed transition-all ${
            errors.location ? 'border-red-400 bg-red-50 text-red-500'
            : pinnedLocation ? 'bg-amber-50 border-amber-400 text-amber-700'
            : 'bg-[#F5F0E8] border-[#C8B89A] text-[#7A6A5A] hover:border-amber-400 hover:text-amber-600'
          }`}>
          <span>📍</span>
          {pinnedLocation ? <span className="font-mono text-xs">{pinnedLocation.lat}, {pinnedLocation.lng}</span> : 'Pin Location on Map'}
        </button>
        <FieldError message={errors.location} />
      </div>

      {/* Nature of Danger */}
      <div>
        <label className="block text-[10px] font-bold tracking-widest text-[#7A6A5A] uppercase mb-1.5">Nature of Danger</label>
        <input type="text" value={danger} onChange={(e) => setDanger(e.target.value)}
          placeholder="e.g. Structural collapse, illegal construction nearby, vandalism..."
          className="w-full bg-white border border-[#E0D5C5] rounded-xl px-4 py-3 text-sm text-[#2A2A2A] placeholder-[#B8A898] focus:outline-none focus:ring-2 focus:ring-amber-400/30 focus:border-amber-400 transition-all" />
      </div>

      {/* Urgency */}
      <div>
        <label className="block text-[10px] font-bold tracking-widest text-[#7A6A5A] uppercase mb-2">Urgency Level</label>
        <div className="flex flex-wrap gap-2">
          {urgencyLevels.map((u) => (
            <button key={u.value} type="button" onClick={() => setUrgency(u.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${urgency === u.value ? u.color + ' ring-2 ring-offset-1 ring-current' : 'bg-white border-[#E0D5C5] text-[#7A6A5A] hover:border-[#B8A898]'}`}>
              {u.label}
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-base font-semibold text-[#2A2A2A] mb-2">
          Description <span className="text-red-400 text-sm">*</span>
        </label>
        <textarea value={description} onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the current state of the monument and the specific threats it faces..."
          rows={4} className={`w-full bg-white border rounded-xl px-4 py-3 text-sm text-[#2A2A2A] placeholder-[#B8A898] focus:outline-none focus:ring-2 transition-all resize-none ${
            errors.description ? 'border-red-400 focus:ring-red-400/30' : 'border-[#E0D5C5] focus:ring-amber-400/30 focus:border-amber-400'
          }`} />
        <div className="flex items-center justify-between mt-1">
          <FieldError message={errors.description} />
          <span className={`text-xs ml-auto ${description.length < 20 ? 'text-[#B8A898]' : 'text-green-500'}`}>
            {description.length} / 20 min
          </span>
        </div>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-[10px] font-bold tracking-widest text-[#7A6A5A] uppercase mb-1.5">Tags</label>
        <TagsInput tags={tags} setTags={setTags} />
      </div>

      {/* Evidence Photos */}
      <div>
        <label className="block text-[10px] font-bold tracking-widest text-[#7A6A5A] uppercase mb-3">
          Evidence Photos <span className="text-red-400">*</span> <span className="normal-case font-normal text-[#9A8A76]">(1–5 photos)</span>
        </label>
        <PhotoGrid photos={photos} onAdd={addPhoto} onRemove={removePhoto} error={errors.photos} />
      </div>

      {/* Submit */}
      <div className="flex items-center justify-between pt-2">
        <div>
          {Object.keys(errors).filter(k => k !== 'submit').length > 0 && (
            <p className="text-xs text-red-500">Please fix the errors above before submitting.</p>
          )}
          {errors.submit && <p className="text-xs text-red-500">{errors.submit}</p>}
        </div>
        <div className="flex items-center gap-3 ml-auto">
          <button type="button" className="px-6 py-2.5 rounded-xl text-sm font-medium text-[#7A6A5A] hover:bg-[#F0EAE0] transition-colors">Cancel</button>
          <button type="button" onClick={handleSubmit} disabled={isLoading}
            className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition-colors shadow-sm">
            {isLoading ? <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span> Submitting...</> : <>Submit Alert <span>→</span></>}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Page ── */
export default function ContributePage() {
  const [collapsed, setCollapsed] = useState(false);
  const [tab, setTab] = useState('standard');

  return (
    <div className="flex min-h-screen bg-[#FAF8F3]">
      <ProfileSidebar activeItem="contribute" collapsed={collapsed} onToggle={() => setCollapsed((p) => !p)} />
      <main className={`flex-1 transition-all duration-300 ${collapsed ? 'lg:ml-[72px]' : 'lg:ml-[240px]'} mb-20 lg:mb-0`}>
        <div className="max-w-2xl mx-auto px-4 py-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#1A1A1A] mb-2" style={{ fontFamily: 'Georgia, serif' }}>Share a Discovery</h1>
            <p className="text-[#7A6A5A] text-sm">Document the architectural heritage of Algeria for future generations.</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-[#E6D3A3]/60 p-8" style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div className="flex rounded-xl border border-[#E0D5C5] overflow-hidden mb-7">
              <button
                type="button"
                onClick={() => setTab('standard')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-base font-semibold border-r border-[#E0D5C5] transition-all
                  ${tab === 'standard'
                    ? 'bg-white text-[#B86A3C] shadow-md ring-2 ring-[#B86A3C]/20 z-10'
                    : 'bg-[#F5F0E8] text-[#7A6A5A] hover:bg-white hover:text-[#B86A3C]'}
                `}
              >
                <span className="text-xl">🏛</span> Standard Heritage Post
              </button>
              <button
                type="button"
                onClick={() => setTab('danger')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-base font-semibold transition-all
                  ${tab === 'danger'
                    ? 'bg-white text-amber-700 shadow-md ring-2 ring-amber-200 z-10'
                    : 'bg-[#F5F0E8] text-[#7A6A5A] hover:bg-white hover:text-amber-700'}
                `}
              >
                <span className="text-xl">⚠</span> Monument in Danger
              </button>
            </div>
            {tab === 'standard' ? <StandardForm /> : <DangerForm />}
          </div>
        </div>
      </main>
    </div>
  );
}
