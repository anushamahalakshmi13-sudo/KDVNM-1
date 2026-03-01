import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Image as ImageIcon, MapPin, Navigation, CheckCircle, X, Check, Mic, MicOff, AlignLeft, Bot } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for Default Leaflet Marker Icon in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function LocationSelector({ position, setPosition }) {
    useMapEvents({
        click(e) {
            setPosition(e.latlng);
        },
    });
    return position ? <Marker position={position}></Marker> : null;
}

export default function ReportWaste() {
    const [image, setImage] = useState(null);
    const [location, setLocation] = useState(null);
    const [loadingLoc, setLoadingLoc] = useState(false);
    const [showMap, setShowMap] = useState(false);
    const [mapPos, setMapPos] = useState(null);
    const [description, setDescription] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [nlpTags, setNlpTags] = useState([]);
    const cameraInputRef = useRef(null);
    const galleryInputRef = useRef(null);
    const navigate = useNavigate();

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = () => {
        setImage(null);
        if (galleryInputRef.current) galleryInputRef.current.value = '';
        if (cameraInputRef.current) cameraInputRef.current.value = '';
    };

    const detectLocation = () => {
        setLoadingLoc(true);
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        lat: position.coords.latitude.toFixed(4),
                        lng: position.coords.longitude.toFixed(4),
                        address: "Detecting address..."
                    });
                    // Mock geocoding delay
                    setTimeout(() => {
                        setLocation(prev => ({ ...prev, address: "123 Eco Blvd, Green District" }));
                        setLoadingLoc(false);
                    }, 1000);
                },
                (error) => {
                    console.error("Error getting location:", error);
                    alert("Couldn't retrieve location. Please permit location access.");
                    setLoadingLoc(false);
                }
            );
        } else {
            alert("Geolocation is not supported by your browser");
            setLoadingLoc(false);
        }
    };

    const parseNLP = (text) => {
        const tags = [];
        const lowerText = text.toLowerCase();

        if (lowerText.match(/plastic/)) tags.push('Plastic');
        if (lowerText.match(/organic|food|plant|vegetable|fruit/)) tags.push('Organic');
        if (lowerText.match(/electronic|e-waste|battery|laptop|phone/)) tags.push('E-Waste');
        if (lowerText.match(/medical|hospital|syringe|blood/)) tags.push('Hazardous');
        if (lowerText.match(/urgent|immediately|emergency/)) tags.push('High Priority');

        // Remove duplicates
        setNlpTags([...new Set(tags)]);
    };

    const startListening = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Your browser does not support Speech Recognition. Please try typing instead.");
            return;
        }
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => setIsListening(true);

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            const newText = description ? `${description} ${transcript}` : transcript;
            setDescription(newText);
            parseNLP(newText);
        };

        recognition.onerror = (event) => {
            console.error("Speech recognition error", event.error);
            setIsListening(false);
        };

        recognition.onend = () => setIsListening(false);
        recognition.start();
    };

    const handleAnalyze = () => {
        if (!image) {
            alert("Please upload a photo of the waste.");
            return;
        }
        if (!location) {
            alert("Please provide the location.");
            return;
        }
        // Navigate directly to Sector Assignment bypassing AI Analysis
        navigate('/assignment', { state: { image, tags: nlpTags } });
    };

    return (
        <div className="screen-container" style={{ backgroundColor: 'var(--color-surface)' }}>
            <h1 className="header" style={{ marginBottom: '2rem', textAlign: 'left', fontSize: '1.75rem' }}>Report Waste</h1>

            {/* Section 1: Image Upload */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Camera size={20} color="var(--color-primary)" />
                    Upload Photo
                </h2>

                {!image ? (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <button
                            className="btn glass-card"
                            style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', border: '1px dashed #D1D5DB', cursor: 'pointer', background: 'var(--color-bg)' }}
                            onClick={() => cameraInputRef.current?.click()}
                        >
                            <Camera size={32} color="var(--color-text-light)" />
                            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Take Photo / Camera</span>
                        </button>
                        <button
                            className="btn glass-card"
                            style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', border: '1px dashed #D1D5DB', cursor: 'pointer', background: 'var(--color-bg)' }}
                            onClick={() => galleryInputRef.current?.click()}
                        >
                            <ImageIcon size={32} color="var(--color-text-light)" />
                            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Upload Gallery</span>
                        </button>
                    </div>
                ) : (
                    <div className="animate-fade-in" style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', height: '250px' }}>
                        <img src={image} alt="Waste Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <button
                            onClick={removeImage}
                            style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                        >
                            <X size={20} />
                        </button>
                    </div>
                )}
                {/* Camera Input specifically requesting environment (back) camera */}
                <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    ref={cameraInputRef}
                    style={{ display: 'none' }}
                    onChange={handleImageUpload}
                />
                {/* Standard file input for gallery uploads */}
                <input
                    type="file"
                    accept="image/*"
                    ref={galleryInputRef}
                    style={{ display: 'none' }}
                    onChange={handleImageUpload}
                />
            </section>

            {/* Section 2: Voice & NLP Description */}
            <section style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <AlignLeft size={20} color="var(--color-primary)" />
                    Description & NLP
                </h2>
                <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ position: 'relative' }}>
                        <textarea
                            className="input-field"
                            placeholder="Describe the waste or tap the mic to speak..."
                            rows="3"
                            value={description}
                            onChange={(e) => {
                                setDescription(e.target.value);
                                parseNLP(e.target.value);
                            }}
                            style={{ resize: 'none', paddingRight: '3rem', marginBottom: 0 }}
                        ></textarea>
                        <button
                            onClick={isListening ? null : startListening}
                            style={{ position: 'absolute', bottom: '10px', right: '10px', background: isListening ? 'var(--color-danger)' : 'var(--color-primary-light)', padding: '0.5rem', borderRadius: '50%', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isListening ? 'white' : 'var(--color-primary-dark)', transition: 'all 0.2s' }}
                            title="Tap to speak"
                        >
                            {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                        </button>
                    </div>

                    {nlpTags.length > 0 && (
                        <div className="animate-fade-in" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
                            <Bot size={16} color="var(--color-accent-blue)" />
                            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', fontWeight: 600 }}>AI Tags:</span>
                            {nlpTags.map(tag => (
                                <span key={tag} style={{ backgroundColor: 'var(--color-accent-blue)', color: 'white', fontSize: '0.65rem', fontWeight: 600, padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-full)' }}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Section 3: Location Input */}
            <section style={{ marginBottom: 'auto' }}>
                <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <MapPin size={20} color="var(--color-primary)" />
                    Location
                </h2>

                {!location && !showMap ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <button
                            className="btn btn-primary"
                            onClick={detectLocation}
                            disabled={loadingLoc}
                            style={{ display: 'flex', gap: '0.5rem' }}
                        >
                            <Navigation size={18} />
                            {loadingLoc ? 'Detecting...' : 'Auto-detect Location'}
                        </button>
                        <button
                            className="btn btn-outline"
                            style={{ display: 'flex', gap: '0.5rem' }}
                            onClick={() => {
                                setShowMap(true);
                                // Defaulting map center to a generic location (e.g., India) if geolocation isn't ready
                                if (!mapPos) setMapPos({ lat: 20.5937, lng: 78.9629 });
                            }}
                        >
                            <MapPin size={18} />
                            Select on Map
                        </button>
                    </div>
                ) : showMap ? (
                    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ height: '300px', width: '100%', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                            <MapContainer center={[mapPos.lat, mapPos.lng]} zoom={5} style={{ height: '100%', width: '100%' }}>
                                <TileLayer
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    attribution="&copy; OpenStreetMap contributors"
                                />
                                <LocationSelector position={mapPos} setPosition={setMapPos} />
                            </MapContainer>
                        </div>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-light)', textAlign: 'center' }}>
                            Tap on the map to place the marker.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                className="btn btn-outline"
                                style={{ flex: 1 }}
                                onClick={() => setShowMap(false)}
                            >
                                Cancel
                            </button>
                            <button
                                className="btn btn-primary"
                                style={{ flex: 1, display: 'flex', gap: '0.5rem' }}
                                onClick={() => {
                                    setLocation({
                                        lat: mapPos.lat.toFixed(4),
                                        lng: mapPos.lng.toFixed(4),
                                        address: "Selected from Map"
                                    });
                                    setShowMap(false);
                                }}
                            >
                                <Check size={18} />
                                Confirm
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="glass-card animate-fade-in" style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', backgroundColor: 'var(--color-primary-light)', borderColor: 'var(--color-primary-light)', padding: '1rem' }}>
                        <CheckCircle size={24} color="var(--color-primary-dark)" style={{ flexShrink: 0 }} />
                        <div>
                            <p style={{ color: 'var(--color-text)', fontWeight: 600, marginBottom: '0.25rem' }}>{location.address}</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--color-primary-dark)' }}>Lat: {location.lat}, Lng: {location.lng}</p>
                        </div>
                        <button
                            onClick={() => setLocation(null)}
                            style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--color-text-light)', cursor: 'pointer', textDecoration: 'underline', fontSize: '0.875rem' }}
                        >
                            Change
                        </button>
                    </div>
                )}
            </section>

            {/* Submit Button */}
            <div style={{ paddingTop: '2rem' }}>
                <button
                    className="btn btn-primary"
                    onClick={handleAnalyze}
                    style={{ width: '100%', padding: '1rem' }}
                    disabled={!image || !location}
                >
                    Submit Waste Report
                </button>
            </div>
        </div>
    );
}
