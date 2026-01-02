'use client';
import '@photo-sphere-viewer/core/index.css'
import '@photo-sphere-viewer/markers-plugin/index.css';
import React, { useState, useRef, useEffect } from 'react';
import {
  GoogleMap,
  useLoadScript,
  Marker,
  InfoWindow,
  Polyline,
} from '@react-google-maps/api';
import { Viewer } from '@photo-sphere-viewer/core';
import { MarkersPlugin } from '@photo-sphere-viewer/markers-plugin';
import locations from './locations.json'; // Assuming you have a locations.js file with the location data

const containerStyle = {
  width: '100%',
  height: '100vh',
  borderRadius: '10px',
};

const center = {
  lat: -20.160941496228638,
  lng:28.595488795635124,
};


const pathCoordinates = [
  { lat: -20.097388290120286, lng: 28.55007303202967 },
  { lat: -20.097487786204066, lng: 28.550117288471426 },
  { lat: -20.09771385618803, lng: 28.550274197687855 },
];

const polylineOptions = {
  strokeColor: '#00BFFF',
  strokeOpacity: 0.8,
  strokeWeight: 4,
  clickable: true,
  draggable: false,
  editable: false,
  geodesic: true,
};



const PanoramaViewer = ({ location, onNavigate }: any) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const viewerRef = React.useRef<Viewer | null>(null);
  const [selectedInfoContent, setSelectedInfoContent] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    viewerRef.current = new Viewer({
      container: containerRef.current,
      panorama: location.panorama,
      plugins: [[MarkersPlugin, {}]],
      navbar: ['zoom', 'fullscreen'],
      defaultYaw: location.defaultYaw ?? 0,
      defaultPitch: location.defaultPitch ?? 0,
    });

    const markersPlugin = viewerRef.current.getPlugin(MarkersPlugin) as MarkersPlugin;

    location.hotspots.forEach((hotspot: any) => {
      let rotation = 0;
      if (hotspot.type === 'navigation') {
        const targetLoc = locations.find((l) => l.id === hotspot.targetId);
      }

      markersPlugin.addMarker({
        id: hotspot.id,
        position: {
          yaw:hotspot.longitude,
          pitch: hotspot.latitude,
        },
        image: hotspot.icon,
        size: { width: 32, height: 32 },
        tooltip: hotspot.tooltip,
        anchor: 'bottom center',
        data: hotspot,
        rotation,
      });
    });

    const onSelect = (e: any) => {
      const { data } = e.marker;
      if (data.type === 'navigation' && data.targetId) {
        setSelectedInfoContent(null);
        onNavigate(data.targetId);
      } else if (data.type === 'info') {
        setSelectedInfoContent(data.content);
      }
    };
    markersPlugin.addEventListener('select-marker', onSelect);

    return () => {
      markersPlugin.removeEventListener('select-marker', onSelect);
      viewerRef.current?.destroy();
      viewerRef.current = null;
      setSelectedInfoContent(null);
    };
  }, [location]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      {selectedInfoContent && (
        <div
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'rgba(255,255,255,0.95)',
            padding: '15px',
            borderRadius: '8px',
            maxWidth: '300px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
            zIndex: 10,
          }}
          onClick={() => setSelectedInfoContent(null)}
        >
          {/* DangerouslySetInnerHTML used because content is HTML string */}
          <div dangerouslySetInnerHTML={{ __html: selectedInfoContent }} />
          <button
            style={{
              marginTop: '8px',
              padding: '6px 12px',
              cursor: 'pointer',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
            }}
            onClick={() => setSelectedInfoContent(null)}
          >
            Close Info
          </button>
        </div>
      )}
    </div>
  );
};

const Map = () => {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: "AIzaSyAaEEB8SXLkjWcCDWIwL8TivUdOFeoy4jI"
  });
  const [selectedPlace, setSelectedPlace] = useState<any>(null);
  const [panoramaOpen, setPanoramaOpen] = useState(false);
  const [currentLocationId, setCurrentLocationId] = useState<number | null>(null);
  if (loadError) return <div>Error loading maps</div>;
  if (!isLoaded) return <div>Loading maps...</div>;

  const findLocationById = (id: number) => locations.find((loc) => loc.id === id) || null;

  const handleNavigate = (targetId: number) => {
    const newLocation = findLocationById(targetId);
    if (newLocation) {
      setCurrentLocationId(targetId);
      setSelectedPlace(newLocation);
    }
  };

  const handleMarkerClick = (location: any) => {
    setSelectedPlace(location);
    setCurrentLocationId(location.id);
    setPanoramaOpen(false);
  };

  const openPanorama = () => {
    if (selectedPlace) setPanoramaOpen(true);
  };

  const currentLocation = currentLocationId ? findLocationById(currentLocationId) : null;

  return (
    <section style={{ height: '100vh', width: '100%', position: 'relative' }}>

        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={19}
          options={{ 
            zoomControl: true,
            mapTypeId:'hybrid'
          }}
        >
          {locations.map((location) => (
            <Marker
              key={location.id}
              position={location.position}
              label={location.name[0]}
              onClick={() => handleMarkerClick(location)}
            />
          ))}

          <Polyline path={pathCoordinates} options={polylineOptions} />

          {selectedPlace && !panoramaOpen && (
            <InfoWindow
  position={selectedPlace.position}
  onCloseClick={() => setSelectedPlace(null)}
>
  <div style={{
    maxWidth: 250,
    padding: "10px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#fff",
    borderRadius: "8px",
  }}>
    <h3 style={{ margin: "0 0 8px 0", fontSize: "16px", color: "#333" }}>
      {selectedPlace.name}
    </h3>
    <img
      src={selectedPlace.image}
      alt={selectedPlace.name}
      style={{
        width: "100%",
        height:'100px',
        objectFit:'cover',
        borderRadius: "8px",
        marginBottom: "8px",
      }}
    />
    <p style={{ margin: 0, fontSize: "14px", color: "#666" }}>
      {selectedPlace.description}
    </p>
    <button
      onClick={openPanorama}
      style={{
        marginTop: "10px",
        padding: "6px 12px",
        border: "none",
        borderRadius: "4px",
        backgroundColor: "#007BFF",
        color: "#fff",
        cursor: "pointer",
      }}
    >
      View 360°
    </button>
  </div>
</InfoWindow>
          )}
        </GoogleMap>

      {panoramaOpen && currentLocation && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.9)',
            zIndex: 10000,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <button
            onClick={() => setPanoramaOpen(false)}
            style={{
              alignSelf: 'flex-end',
              margin: 10,
              padding: '10px 20px',
              fontSize: 16,
              cursor: 'pointer',
              background: '#fff',
              border: 'none',
              borderRadius: 4,
            }}
          >
            Close ✖
          </button>

          <div style={{ flexGrow: 1 }}>
            <PanoramaViewer location={currentLocation} onNavigate={handleNavigate} />
          </div>
        </div>
      )}
    </section>
  );
};

export default Map;
