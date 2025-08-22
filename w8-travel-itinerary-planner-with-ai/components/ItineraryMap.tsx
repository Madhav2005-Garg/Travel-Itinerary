import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { GoogleMap, useJsApiLoader, Polyline } from '@react-google-maps/api';
import type { MappableLocation } from '../types';

// Map styling to make it more attractive
const mapStyles = [
    { elementType: 'geometry', stylers: [{ color: '#f5f5f5' }] },
    { elementType: 'labels.icon', stylers: [{ visibility: 'off' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#616161' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#f5f5f5' }] },
    { featureType: 'administrative.land_parcel', stylers: [{ visibility: 'off' }] },
    { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#bdbdbd' }] },
    { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#eeeeee' }] },
    { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
    { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#e5e5e5' }] },
    { featureType: 'poi.park', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#ffffff' }] },
    { featureType: 'road.arterial', elementType: 'labels.text.fill', stylers: [{ color: '#757575' }] },
    { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#dadada' }] },
    { featureType: 'road.highway', elementType: 'labels.text.fill', stylers: [{ color: '#616161' }] },
    { featureType: 'road.local', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
    { featureType: 'transit.line', elementType: 'geometry', stylers: [{ color: '#e5e5e5' }] },
    { featureType: 'transit.station', elementType: 'geometry', stylers: [{ color: '#eeeeee' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c9c9c9' }] },
    { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#9e9e9e' }] },
];

const mapContainerStyle = {
  height: '100%',
  width: '100%',
  borderRadius: '0.5rem',
};

const libraries: ('marker')[] = ['marker'];

interface ItineraryMapProps {
  locations: MappableLocation[];
  activeDay: number | null;
}

// Custom marker component using AdvancedMarkerElement
const CustomMarker: React.FC<{
  position: { lat: number; lng: number };
  isActive: boolean;
  isDimmed: boolean;
  title: string;
  zIndex: number;
}> = ({ position, isActive, isDimmed, title, zIndex }) => {
  const [marker, setMarker] = useState<any>(null);

  useEffect(() => {
    if (!(window as any).google?.maps?.marker?.AdvancedMarkerElement) {
      console.warn('AdvancedMarkerElement not available, falling back to regular marker');
      return;
    }

    const { AdvancedMarkerElement } = (window as any).google.maps.marker;
    
    const pinElement = document.createElement('div');
    pinElement.style.width = `${isActive ? 20 : 12}px`;
    pinElement.style.height = `${isActive ? 20 : 12}px`;
    pinElement.style.borderRadius = '50%';
    pinElement.style.backgroundColor = isActive ? '#f43f5e' : '#1d4ed8';
    pinElement.style.border = '2px solid #ffffff';
    pinElement.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)';
    pinElement.style.opacity = isDimmed ? '0.4' : '1';
    pinElement.style.zIndex = zIndex.toString();

    const advancedMarker = new AdvancedMarkerElement({
      position,
      title,
      content: pinElement,
    });

    setMarker(advancedMarker);

    return () => {
      if (marker) {
        marker.map = null;
      }
    };
  }, [position, isActive, isDimmed, title, zIndex]);

  return null;
};

const ItineraryMap: React.FC<ItineraryMapProps> = ({ locations, activeDay }) => {
  // Support both Vite env and optional window fallback
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || (window as any).GOOGLE_MAPS_API_KEY || '';

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    libraries,
    version: 'weekly',
    language: 'en',
    region: 'US',
    authReferrerPolicy: 'origin'
  });

  const [map, setMap] = useState<any | null>(null);
  const [iconOffset, setIconOffset] = useState<string>('0%');

  const onLoad = useCallback((mapInstance: any) => {
    setMap(mapInstance);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  // Fit bounds to locations
  useEffect(() => {
    if (map && locations.length > 0 && (window as any).google?.maps?.LatLngBounds) {
      const bounds = new (window as any).google.maps.LatLngBounds();
      locations.forEach(loc => {
        bounds.extend(new (window as any).google.maps.LatLng(loc.lat, loc.lng));
      });
      map.fitBounds(bounds);

      // Add padding if there's only one location
      if (locations.length === 1) {
          map.setZoom(14);
      }
    }
  }, [map, locations]);

  // Animate the arrow icons along the polyline by advancing the offset
  useEffect(() => {
    if (locations.length <= 1) return;
    
    let animationId: number;
    let startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = (elapsed % 3000) / 3000; // 3 second cycle
      const offset = Math.floor(progress * 100);
      setIconOffset(`${offset}%`);
      animationId = requestAnimationFrame(animate);
    };
    
    animationId = requestAnimationFrame(animate);
    
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [locations.length]);
  
  const center = useMemo(() => ({ lat: 48.8566, lng: 2.3522 }), []); // Default to Paris

  if (loadError) {
    return (
        <div className="aspect-square w-full bg-red-100 rounded-lg flex flex-col items-center justify-center p-4 text-red-800 text-center">
            <h4 className="font-bold mb-2">Map Loading Error</h4>
            <p className="text-sm">
                Could not load the map. This is often caused by an invalid API key or configuration issues.
            </p>
            <ul className="text-xs list-disc list-inside mt-2 text-left">
                <li>Ensure the API key is correct in your .env file.</li>
                <li>Verify the <strong>Maps JavaScript API</strong> is enabled in your Google Cloud Console.</li>
                <li>Check for billing issues on your Google Cloud project.</li>
                <li>Make sure your API key has the necessary permissions.</li>
            </ul>
            <div className="mt-4 p-2 bg-yellow-100 rounded text-xs">
                <strong>Setup Instructions:</strong><br/>
                1. Copy env.example to .env<br/>
                2. Add your Google Maps API key to .env<br/>
                3. Enable Maps JavaScript API in Google Cloud Console
            </div>
        </div>
    );
  }
  
  if (!isLoaded) return <div className="aspect-square w-full bg-gray-200 rounded-lg flex items-center justify-center animate-pulse"><p className="text-gray-500">Loading Map...</p></div>;

  return (
    <div className="aspect-square w-full rounded-lg overflow-hidden border-2 border-gray-200 shadow-inner">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={10}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={{ styles: mapStyles, disableDefaultUI: true, zoomControl: true }}
      >
        {locations.map((loc, index) => {
          const isActive = activeDay === loc.day;
          const isDimmed = activeDay !== null && !isActive;

          return (
            <CustomMarker
              key={`${loc.name}-${index}`}
              position={{ lat: loc.lat, lng: loc.lng }}
              title={`Day ${loc.day}: ${loc.name}`}
              isActive={isActive}
              isDimmed={isDimmed}
              zIndex={isActive ? 999 : index}
            />
          );
        })}
        {locations.length > 1 && (
          <Polyline
            path={locations.map(l => ({ lat: l.lat, lng: l.lng }))}
            options={{
              strokeColor: '#0ea5e9',
              strokeWeight: 5,
              strokeOpacity: 0.9,
              geodesic: true,
              icons: [
                {
                  icon: {
                    path: (window as any).google?.maps?.SymbolPath?.FORWARD_CLOSED_ARROW || 'M 0,-1 L 5 ,0 L 0,1 Z',
                    scale: 4,
                    strokeColor: '#ffffff',
                    fillColor: '#0ea5e9',
                    fillOpacity: 1,
                    strokeWeight: 2,
                  },
                  offset: iconOffset,
                  repeat: '80px',
                },
              ],
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
};

export default ItineraryMap;