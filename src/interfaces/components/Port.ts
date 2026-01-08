export interface Port {
  type:'port';
  id: string;
  port_id: number;
  unlocode: string;
  name: string;
  terminal: boolean;
  dry: boolean;
  country_code: string;
  distance: string;
  lat: string;
  lng: string;
  portkey: string;
}