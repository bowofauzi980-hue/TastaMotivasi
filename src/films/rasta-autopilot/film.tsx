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
 {at:5,set:"rasta-story-storm",look:"night",cam:{p:[[-5,3.5,8],[-3,3.8,6]],t:[[0,3,0],[0,3,0]],fov:[40,34]},punch:[{at:6.2,amt:0.13}],render:({tl,T})=><><SceneWorld mood="storm"/><Avatar o={HERO} pose={P.shocked(tl)} expr="shock" pos={[-1,0,2]} yaw={-0.4}/></>},
 {at:10,set:"rasta-story-dawn",look:"dusk",cam:{p:[[13,6,14],[8,4.5,10]],t:[[0,3,0],[1,3,0]],fov:[50,43]},render:({tl,T})=><><SceneWorld mood="dawn"/><Avatar o={HERO} pose={P.walk(tl,1.1)} expr="determined" pos={[-2+tl*0.7,0,3]}/></>},
 {at:17,set:"rasta-story-dawn",look:"golden",cam:{p:[[4,3.4,8],[2.5,3,6]],t:[[0,3.8,0],[0,3.8,0]],fov:[34,30]},punch:[{at:18.1,amt:0.12}],render:({tl,T})=><><SceneWorld mood="dawn"/><Avatar o={HERO} pose={P.pull(tl)} expr="worried" pos={[0,0,2]}/></>},
 {at:24,set:"rasta-story-sun",look:"golden",cam:{p:[[-8,6,12],[-5,4.5,9]],t:[[0,4,0],[0,4,0]],fov:[48,40]},render:({tl,T})=><><SceneWorld mood="sun"/><Avatar o={HERO} pose={P.explain(tl)} expr="determined" pos={[-1+tl*0.45,0,2]}/></>},
 {at:32,set:"rasta-story-sun",look:"golden",cam:{p:[[1,6,16],[0,5,12]],t:[[0,4,0],[0,4,0]],fov:[44,36]},punch:[{at:33.1,amt:0.1}],render:({tl,T})=><><SceneWorld mood="sun"/><Avatar o={HERO} pose={P.cheer(tl)} expr="grin" pos={[0,0,1]}/></>}
];

// Sentence-level captions with phrase-level timing (not word-by-word flicker).
const words = [
  ["Malam itu, lampu jalan padam.",0.2,2.7],
  ["Semua orang pulang, tapi seorang pemuda berhenti.",2.8,6.2],
  ["Ia melihat jalan gelap, dan seorang anak takut menyeberang.",6.4,10.4],
  ["Pemuda itu bisa saja terus pergi.",10.6,12.8],
  ["Namun ia memilih kembali.",13,14.8],
  ["Dengan alat sederhana, ia memperbaiki lampu itu.",15,18],
  ["Tangannya kotor, sepatunya basah, dan beberapa kali ia hampir menyerah.",18.2,22.3],
  ["Tapi ia mencoba sekali lagi.",22.5,24.1],
  ["Saat lampu menyala, jalan kembali terang.",24.3,26.8],
  ["Anak itu tersenyum, dan pemuda tadi ikut tersenyum.",27,29.8],
  ["Kadang, kebaikan kecil yang kita lakukan hari ini, menjadi cahaya besar bagi orang lain.",30,35.1]
].map(([w,s,e])=>({w:String(w),s:Number(s),e:Number(e)}));

export const RastaAutopilot = createFilm({
 shots:SHOTS,captions:makeCaptions({words}),vo:"audio/rasta-narasi.mp3",
 offset:0,voLen:36,tail:2,
 caption:{size:64,top:0.72}
});
