import { useEffect } from "react";
import Leaflet from "leaflet";
import * as ReactLeaflet from "react-leaflet";
import "leaflet/dist/leaflet.css";
import styles from "./Map.module.scss";
import LeafletMarker from "../../../../public/leaflet/images/marker-icon.png";
import LeafletMarker2x from "../../../../public/leaflet/images/marker-icon-2x.png";
import LeafletMarkerShadow from "../../../../public/leaflet/images/marker-shadow.png";

//This component pushes dynamic components as a depency to childrens

const { MapContainer } = ReactLeaflet;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Map = ({ children, className, ...rest }: any) => {
  let mapClassName = styles.map;

  if (className) {
    mapClassName = `${mapClassName} ${className}`;
  }

  async function initialize() {
    Leaflet.Icon.Default.mergeOptions({
      iconRetinaUrl: LeafletMarker2x.src,
      iconUrl: LeafletMarker.src,
      shadowUrl: LeafletMarkerShadow.src,
    });
  }

  useEffect(() => {
    initialize();
  }, []);

  return (
    <MapContainer className={mapClassName} {...rest}>
      {children(ReactLeaflet, Leaflet)}
    </MapContainer>
  );
};

export default Map;
