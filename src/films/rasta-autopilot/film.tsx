import React from "react";
import { Avatar, type Outfit } from "../../engine/Avatar.tsx";
import { Ground, Tree, House } from "../../engine/parts.tsx";
import { box, sphere } from "../../engine/geo.ts";
import { plastic, glow } from "../../engine/mats.ts";
import { makeCaptions } from "../../engine/captions.ts";
import { createFilm, type ShotDef } from "../../engine/Film.tsx";
import * as P from "../../engine/poses.ts";

// RASTA AUTOPILOT v2: cinematic story beats, varied framing, expressive posing.
const HERO: Outfit = {
  skin: "#d69a72", shirt: "#171b24", sleeve: "#171b24", pants: "#252a35",
  shoes: "#d9473f", hat: "none", hair: "#17120f", trim: "#d83b35"
};

const SceneWorld: React.FC<{ mood: "storm" | "dawn" | "sun" }> = ({ mood }) => {
 const sky = mood === "storm" ? "#334052" : mood === "dawn" ? "#b66b54" : "#f0c06b";
 return <>
  <Ground tex="grass" size={160} rep={22} tint={mood==="storm"?"#82909a":"#d5c18d"} />
  <House pos={[-14,0,-18]} w={12} d={10} h={7} wall={mood==="storm"?"#8b8a92":"#e0c7a0"} />
  <House pos={[18,0,-23]} w={10} d={9} h={6} wall="#e9d7bb" />
  {[-28,-16,13,28].map((x,i)=><Tree key={x} pos={[x,0,-12-(i%2)*8]} s={1.1+(i%2)*0.25} kind="round" />)}
  <mesh geometry={box(7,0.22,48,0.04)} material={plastic(mood==="storm"?"#655b57":"#9b7855")} position={[0,0.12,4]} />
  {/* A small glowing street lamp becomes the visual payoff. */}
  <mesh geometry={box(0.22,7,0.22)} material={plastic("#4c4b4a")} position={[5,3.5,-2]} />
  <mesh geometry={box(1.1,0.22,0.22)} material={plastic("#4c4b4a")} position={[5.45,6.8,-2]} />
  <mesh geometry={sphere(0.55,20,12)} material={glow(mood==="storm"?"#fff0b0":"#ffe6a2", mood==="storm"?3.2:1.8)} position={[5.9,6.5,-2]} />
  <mesh geometry={box(0.25,1.4,0.25)} material={plastic("#d4b16a")} position={[-3.3,0.8,4]} />
  <mesh geometry={box(0.25,1.4,0.25)} material={plastic("#d4b16a")} position={[3.3,0.8,4]} />
 </>;
};

const SHOTS: ShotDef[] = [
 {at:0,set:"rasta-story-storm",look:"night",cam:{p:[[9,5,12],[7,4,9]],t:[[0,3,0],[0,3,0]],fov:[46,40]},render:({tl,T})=><><SceneWorld mood="storm"/><Avatar o={HERO} pose={P.think(tl)} expr="worried" pos={[-1,0,2]} yaw={0.2}/></>},
 {at:5,set:"rasta-story-storm",look:"night",cam:{p:[[-5,3.5,8],[-3,3.8,6]],t:[[0,3,0],[0,3,0]],fov:[40,34]},punch:[{at:6.2,amt:0.13}],render:({tl,T})=><><SceneWorld mood="storm"/><Avatar o={HERO} pose={P.shocked(tl)} expr="shocked" pos={[-1,0,2]} yaw={-0.4}/></>},
 {at:10,set:"rasta-story-dawn",look:"dusk",cam:{p:[[13,6,14],[8,4.5,10]],t:[[0,3,0],[1,3,0]],fov:[50,43]},render:({tl,T})=><><SceneWorld mood="dawn"/><Avatar o={HERO} pose={P.walk(tl,1.1)} expr="determined" pos={[-2+tl*0.7,0,3]}/></>},
 {at:17,set:"rasta-story-dawn",look:"golden",cam:{p:[[4,3.4,8],[2.5,3,6]],t:[[0,3.8,0],[0,3.8,0]],fov:[34,30]},punch:[{at:18.1,amt:0.12}],render:({tl,T})=><><SceneWorld mood="dawn"/><Avatar o={HERO} pose={P.pull(tl)} expr="worried" pos={[0,0,2]}/></>},
 {at:24,set:"rasta-story-sun",look:"golden",cam:{p:[[-8,6,12],[-5,4.5,9]],t:[[0,4,0],[0,4,0]],fov:[48,40]},render:({tl,T})=><><SceneWorld mood="sun"/><Avatar o={HERO} pose={P.explain(tl)} expr="determined" pos={[-1+tl*0.45,0,2]}/></>},
 {at:32,set:"rasta-story-sun",look:"golden",cam:{p:[[1,6,16],[0,5,12]],t:[[0,4,0],[0,4,0]],fov:[44,36]},punch:[{at:33.1,amt:0.1}],render:({tl,T})=><><SceneWorld mood="sun"/><Avatar o={HERO} pose={P.cheer(tl)} expr="grin" pos={[0,0,1]}/></>}
];

const words = [
 ["Malam",0.2,0.7],["itu,",0.71,1],["lampu",1.1,1.6],["jalan",1.61,2.05],["padam.",2.06,2.7],
 ["Semua",2.8,3.3],["orang",3.31,3.7],["pulang,",3.71,4.2],["tapi",4.21,4.5],["seorang",4.51,5],["pemuda",5.01,5.5],["berhenti.",5.51,6.2],
 ["Ia",6.4,6.7],["melihat",6.71,7.1],["jalan",7.11,7.5],["gelap,",7.51,8],["dan",8.01,8.3],["seorang",8.31,8.8],["anak",8.81,9.2],["takut",9.21,9.6],["menyeberang.",9.61,10.4],
 ["Pemuda",10.6,11.1],["itu",11.11,11.4],["bisa",11.41,11.7],["saja",11.71,12],["terus",12.01,12.4],["pergi.",12.41,12.8],
 ["Namun",13,13.5],["ia",13.51,13.7],["memilih",13.71,14.2],["kembali.",14.21,14.8],
 ["Dengan",15,15.4],["alat",15.41,15.7],["sederhana,",15.71,16.3],["ia",16.31,16.5],["memperbaiki",16.51,17.2],["lampu",17.21,17.6],["itu.",17.61,18],
 ["Tangannya",18.2,18.8],["kotor,",18.81,19.2],["sepatunya",19.21,19.8],["basah,",19.81,20.2],["dan",20.21,20.4],["beberapa",20.41,20.8],["kali",20.81,21.1],["ia",21.11,21.3],["hampir",21.31,21.7],["menyerah.",21.71,22.3],
 ["Tapi",22.5,22.8],["ia",22.81,23],["mencoba",23.01,23.4],["sekali",23.41,23.7],["lagi.",23.71,24.1],
 ["Saat",24.3,24.6],["lampu",24.61,25],["menyala,",25.01,25.5],["jalan",25.51,25.9],["kembali",25.91,26.3],["terang.",26.31,26.8],
 ["Anak",27,27.3],["itu",27.31,27.5],["tersenyum,",27.51,28],["dan",28.01,28.2],["pemuda",28.21,28.7],["tadi",28.71,29],["ikut",29.01,29.3],["tersenyum.",29.31,29.8],
 ["Kadang,",30,30.5],["kebaikan",30.51,31],["kecil",31.01,31.3],["yang",31.31,31.5],["kita",31.51,31.8],["lakukan",31.81,32.2],["hari",32.21,32.5],["ini,",32.51,32.8],["menjadi",32.81,33.3],["cahaya",33.31,33.7],["besar",33.71,34],["bagi",34.01,34.3],["orang",34.31,34.6],["lain.",34.61,35.1]
].map(([w,s,e])=>({w:String(w),s:Number(s),e:Number(e)}));

export const RastaAutopilot = createFilm({
 shots:SHOTS,captions:makeCaptions({words}),vo:"audio/rasta-narasi.mp3",
 offset:0,voLen:36,tail:2,
 caption:{size:64,top:0.72}
});
