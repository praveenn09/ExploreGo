import { useEffect, useState } from "react";
import { useJsApiLoader, GoogleMap, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "100%",
};

const defaultCenter = {
  lat: 28.6139,
  lng: 77.209,
};

const mapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  gestureHandling: "greedy",
  scrollwheel: true,
  clickableIcons: false,
};

const OpenStreetMapView = ({ position }) => {
  const lat = Number(position.lat.toFixed(4));
  const lng = Number(position.lng.toFixed(4));
  const delta = 0.02;
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  const osmSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(
    bbox
  )}&layer=mapnik&marker=${lat},${lng}`;

  return (
    <div className="relative w-full h-full bg-stone-200">
      <iframe
        title="ExploreGo Live Map"
        src={osmSrc}
        className="w-full h-full border-0"
      />
    </div>
  );
};

let googleAuthFailedSession = false;

const GoogleMapView = ({ apiKey, position }) => {
  const [googleAuthFailed, setGoogleAuthFailed] = useState(
    googleAuthFailedSession
  );

  useEffect(() => {
    const prevHandler = window.gm_authFailure;
    window.gm_authFailure = () => {
      googleAuthFailedSession = true;
      setGoogleAuthFailed(true);
      if (typeof prevHandler === "function") prevHandler();
    };

    return () => {
      window.gm_authFailure = prevHandler;
    };
  }, []);

  const { isLoaded, loadError } = useJsApiLoader({
    id: "explorego-google-map",
    googleMapsApiKey: apiKey,
  });

  if (loadError || googleAuthFailed || !isLoaded) {
    return <OpenStreetMapView position={position} />;
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={position}
      zoom={15}
      options={mapOptions}
    >
      <Marker position={position} />
    </GoogleMap>
  );
};

const LiveTracking = () => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const [currentPosition, setCurrentPosition] = useState(defaultCenter);

  useEffect(() => {
    if (!navigator.geolocation) return;

    const updateIfMoved = (position) => {
      const { latitude, longitude } = position.coords;
      setCurrentPosition((prev) => {
        const movedEnough =
          Math.abs(prev.lat - latitude) > 0.0003 ||
          Math.abs(prev.lng - longitude) > 0.0003;
        return movedEnough ? { lat: latitude, lng: longitude } : prev;
      });
    };

    navigator.geolocation.getCurrentPosition(
      updateIfMoved,
      (error) => console.error(error)
    );

    const watchId = navigator.geolocation.watchPosition(
      updateIfMoved,
      (error) => console.error(error)
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  if (!apiKey) {
    return <OpenStreetMapView position={currentPosition} />;
  }

  return <GoogleMapView apiKey={apiKey} position={currentPosition} />;
};

export default LiveTracking;
