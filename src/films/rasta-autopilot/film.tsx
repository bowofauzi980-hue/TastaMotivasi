import React from "react";
import { Avatar, type Outfit } from "../../engine/Avatar.tsx";
import { Ground, Tree, House } from "../../engine/parts.tsx";
import { box } from "../../engine/geo.ts";
import { plastic } from "../../engine/mats.ts";
import { makeCaptions } from "../../engine/captions.ts";
import { createFilm, type ShotDef } from "../../engine/Film.tsx";
import * as P from "../../engine/poses.ts";

// RASTA AUTOPILOT: first quality-render validation.
const HERO: Outfit = {
  skin: "#d69a72", shirt: "#171b24", sleeve: "#171b24", pants: "#252a35",
  shoes: "#d9473f", hat: "none", hair: "#17120f", trim: "#d83b35"
};

const World: React.FC<{ t: number }> = ({ t }) => (
  <>
    <Ground tex="grass" size={180} rep={24} />
    <House pos={[-13,0,-16]} w={12} d={9} h={7} wall="#d9c2a0" />
    <House pos={[15,0,-22]} w={10} d={8} h={6} wall="#e9d7bb" />
    {[-24,-12,12,25].map((x,i)=><Tree key={x} pos={[x,0,-10-(i%2)*7]} s={1.15+(i%2)*0.2} kind="round" />)}
    <mesh geometry={box(8,0.35,34,0.08)} material={plastic("#8b7257")} position={[0,0.18,4]} />
    <mesh geometry={box(0.25,1.4,0.25)} material={plastic("#d4b16a")} position={[-3.7,0.85,4]} />
    <mesh geometry={box(0.25,1.4,0.25)} material={plastic("#d4b16a")} position={[3.7,0.85,4]} />
  </>
);

const SHOTS: ShotDef[] = [
 { at:0,set:"rasta-dawn",look:"dusk",cam:{p:[[2.8,5.2,12],[1.8,4.8,10]],t:[[0,4,0],[0,4,0]],fov:[38,34]},punch:[{at:0.65,amt:0.08}],render:({tl,T})=><><World t={T}/><Avatar o={HERO} pose={P.think(tl)} expr="worried" pos={[0,0,1]}/></> },
 { at:5,set:"rasta-dawn",look:"golden",cam:{p:[[10,7,17],[7,6,13]],t:[[0,3,0],[0,3,1]],fov:[43,39]},render:({tl,T})=><><World t={T}/><Avatar o={HERO} pose={P.walk(tl,0.9)} expr="determined" pos={[0,0,1+tl*1.3]}/></> },
 { at:11,set:"rasta-dawn",look:"golden",cam:{p:[[-5,5,10],[-3.8,4.8,8]],t:[[0,4,0],[0,4.2,0]],fov:[36,32]},punch:[{at:12.1,amt:0.1}],render:({tl,T})=><><World t={T}/><Avatar o={HERO} pose={P.cheer(tl)} expr="grin" pos={[0,0,10]}/></> }
];

const words = [
 ["Pernah",0.2,0.65],["merasa",0.66,1.1],["hidup",1.11,1.48],["terlalu",1.49,1.9],
 ["berat?",1.91,2.55],["Jangan",2.8,3.25],["menyerah",3.26,3.9],["hanya",3.91,4.25],
 ["karena",4.26,4.65],["hari",4.66,4.95],["ini",4.96,5.3],["sulit.",5.31,5.9],
 ["Langkah",6.1,6.6],["kecil",6.61,6.95],["yang",6.96,7.2],["kamu",7.21,7.55],
 ["ambil",7.56,7.95],["hari",7.96,8.25],["ini",8.26,8.6],["bisa",8.61,8.95],
 ["mengubah",8.96,9.5],["masa",9.51,9.8],["depanmu.",9.81,10.5],
 ["Terus",11,11.4],["melangkah.",11.41,12.2],["Cahaya",12.4,12.85],["selalu",12.86,13.25],
 ["menunggu",13.26,13.8],["mereka",13.81,14.15],["yang",14.16,14.4],["tidak",14.41,14.7],
 ["berhenti.",14.71,15.5]
].map(([w,s,e])=>({w:String(w),s:Number(s),e:Number(e)}));

export const RastaAutopilot = createFilm({
 shots: SHOTS, captions: makeCaptions({words}), vo:"audio/rasta-narasi.mp3",
 offset:0, voLen:16, tail:1.5,
 caption:{size:68,top:0.72}
});
