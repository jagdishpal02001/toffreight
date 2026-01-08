import { DefaultMapConstants, LeafletCopyrighUrl } from "../Constants";
import React from "react";
import Maps from "./MapsContainer";

interface MapChildrenProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  TileLayer: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Marker: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Popup: any;
}

function MapComponent({
  coordinates,
  toolTipText,
  width = DefaultMapConstants.width,
  height = DefaultMapConstants.height,
  zoomLevel = DefaultMapConstants.zoomLevel,
}: {
  coordinates: [number, number];
  toolTipText: string;
  width?: string;
  height?: string;
  zoomLevel?: number;
}) {
  return (
    <Maps width={width} height={height} center={coordinates} zoom={zoomLevel}>
      {({ TileLayer, Marker, Popup }: MapChildrenProps) => (
        <>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution={`&copy; <a href="${LeafletCopyrighUrl}">OpenStreetMap</a> contributors`}
          />
          <Marker position={coordinates}>
            <Popup>{toolTipText}</Popup>
          </Marker>
        </>
      )}
    </Maps>
  );
}

export default MapComponent;
