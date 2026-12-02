import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Hall } from '../types';
import { MapPin } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';

// Custom Marker Icon to match brand
const createCustomIcon = () => {
    const iconMarkup = renderToStaticMarkup(
        <div className="relative">
            <div className="w-8 h-8 rounded-full bg-pink-500 border-2 border-white shadow-lg flex items-center justify-center">
                <MapPin size={16} color="white" fill="white" />
            </div>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-pink-500 transform rotate-45 -z-10 translate-y-[-50%]"></div>
        </div>
    );

    return L.divIcon({
        html: iconMarkup,
        className: 'custom-marker-icon',
        iconSize: [32, 42],
        iconAnchor: [16, 42],
        popupAnchor: [0, -42],
    });
};

interface MapProps {
    halls: Hall[];
}

const FitBounds: React.FC<{ halls: Hall[] }> = ({ halls }) => {
    const map = useMap();

    useEffect(() => {
        if (!halls || halls.length === 0) return;

        const bounds = L.latLngBounds(halls.map(h => [h.coordinates.lat, h.coordinates.lng]));

        const fitMap = () => {
            // Invalidate size to ensure map renders correctly
            map.invalidateSize();
            map.fitBounds(bounds, { padding: [50, 50] });
        };

        // Small delay to ensure container is rendered
        const timer = setTimeout(fitMap, 100);

        map.on('popupclose', fitMap);

        return () => {
            clearTimeout(timer);
            map.off('popupclose', fitMap);
        };
    }, [halls, map]);

    return null;
};

const Map: React.FC<MapProps> = ({ halls }) => {
    return (
        <div className="w-full h-full relative z-0" style={{ minHeight: '384px' }}>
            <MapContainer
                center={[1.8667, 103.1167]}
                zoom={11}
                scrollWheelZoom={false}
                doubleClickZoom={false}
                touchZoom={false}
                zoomControl={true}
                dragging={true}
                className="w-full h-full rounded-[2.5rem] z-0"
                style={{ height: "100%", width: "100%", minHeight: '384px' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {halls.map(hall => (
                    <Marker
                        key={hall.id}
                        position={[hall.coordinates.lat, hall.coordinates.lng]}
                        icon={createCustomIcon()}
                    >
                        <Popup>
                            <div className="text-center p-2">
                                <h3 className="font-serif font-bold text-gray-800 mb-1">{hall.name}</h3>
                                <p className="text-xs text-gray-500 mb-2">{hall.location}</p>
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${hall.coordinates.lat},${hall.coordinates.lng}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-pink-500 text-xs font-bold hover:underline inline-block mt-2"
                                >
                                    View on Google Maps →
                                </a>
                            </div>
                        </Popup>
                    </Marker>
                ))}

                <FitBounds halls={halls} />
            </MapContainer>
        </div>
    );
};

export default Map;
