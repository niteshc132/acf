import Image from "next/image.js";
import React, { RefObject, useRef } from "react";
import Map, { MapRef, Marker, NavigationControl } from "react-map-gl";
import { env } from "../env/client.mjs";

const MapboxMapDetail: React.FC<{
  longitude: number;
  latitude: number;
}> = ({ longitude, latitude }) => {
  const mapRef = useRef() as RefObject<MapRef>;
  const mapboxToken = env.NEXT_PUBLIC_MAPBOX_TOKEN;

  return (
    <Map
      initialViewState={{
        longitude,
        latitude,
        zoom: 14,
      }}
      ref={mapRef}
      mapboxAccessToken={mapboxToken}
      mapStyle="mapbox://styles/mapbox/streets-v11"
      dragRotate={false}
      touchPitch={false}
      minZoom={7}
      maxZoom={18}
    >
      <NavigationControl position="top-right" showCompass={false} />
      <Marker
        longitude={longitude}
        latitude={latitude}
        anchor="bottom"
        // offsetTop={-40}
        // offsetLeft={-20}
      >
        {/* <Image src="/pin.svg" alt="Map marker" width={40} height={40} /> */}
      </Marker>
    </Map>
  );
};

export default MapboxMapDetail;
