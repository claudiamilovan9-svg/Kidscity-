"use client";
import {useEffect,useRef} from "react";
import type {Map as LeafletMap,LayerGroup} from "leaflet";
import {Point} from "@/lib/map-distance";
import "leaflet/dist/leaflet.css";
export type Pin=Point&{id:string;name:string;category:string;distance?:number};
const color=(category:string)=>/sport|mișcare/i.test(category)?"#19764f":/art|muzic/i.test(category)?"#a54a81":/joac|aventur/i.test(category)?"#ad6000":"#6547c1";
export default function NearbyLeaflet({pins,origin,radius,onPick}:{pins:Pin[];origin:Point|null;radius:number;onPick:(p:Point)=>void}){
 const el=useRef<HTMLDivElement>(null),map=useRef<LeafletMap|null>(null),layers=useRef<LayerGroup|null>(null),pick=useRef(onPick);
 pick.current=onPick;
 useEffect(()=>{let alive=true;import("leaflet").then(L=>{if(!alive||!el.current)return;const m=L.map(el.current,{scrollWheelZoom:false}).setView([45.76,21.23],12);map.current=m;L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(m);layers.current=L.layerGroup().addTo(m);m.on("click",e=>pick.current({lat:e.latlng.lat,lon:e.latlng.lng}));m.invalidateSize();el.current.dispatchEvent(new Event("map-ready"));});return()=>{alive=false;map.current?.remove();map.current=null;layers.current=null;};},[]);
 useEffect(()=>{let active=true;const draw=()=>{import("leaflet").then(L=>{const m=map.current,g=layers.current;if(!active||!m||!g)return;g.clearLayers();for(const p of pins){const div=document.createElement("div");const title=document.createElement("strong");title.textContent=p.name;div.append(title,document.createElement("br"),document.createTextNode(p.category+(p.distance===undefined?"":" · "+p.distance.toFixed(1)+" km")));L.circleMarker([p.lat,p.lon],{radius:8,color:"#fff",weight:2,fillColor:color(p.category),fillOpacity:1}).bindPopup(div).addTo(g);}if(origin){L.circle([origin.lat,origin.lon],{radius:radius*1000,color:"#6547c1",fillOpacity:0.08,interactive:false}).addTo(g);L.circleMarker([origin.lat,origin.lon],{radius:9,color:"#fff",weight:3,fillColor:"#1676cd",fillOpacity:1}).bindTooltip("Punctul ales").addTo(g);m.fitBounds(L.latLng(origin.lat,origin.lon).toBounds(radius*2000),{maxZoom:16,padding:[12,12]});}else if(pins.length)m.fitBounds(L.latLngBounds(pins.map(p=>[p.lat,p.lon])),{padding:[20,20],maxZoom:14});});};draw();const node=el.current;node?.addEventListener("map-ready",draw);return()=>{active=false;node?.removeEventListener("map-ready",draw);};},[pins,origin,radius]);
 return <div ref={el} aria-label="Hartă interactivă; apasă pentru a alege punctul de plecare" style={{height:350,width:"100%",borderRadius:14,zIndex:0,background:"#ece9f2"}}/>;
}
