import React from "react";
import { Avatar, type Outfit } from "../../engine/Avatar.tsx";
import { Ground, Tree, House } from "../../engine/parts.tsx";
import { box, sphere } from "../../engine/geo.ts";
import { plastic, glow, metal } from "../../engine/mats.ts";
import { makeCaptions } from "../../engine/captions.ts";
import { createFilm, type ShotDef } from "../../engine/Film.tsx";
import * as P from "../../engine/poses.ts";
import { NARRATION_CUES } from "./narration-timing.generated.ts";

// RASTA story character: black hoodie, red details, white/red shoes.
const HERO: Outfit = {
  skin: "#d69a72", shirt: "#171b24", sleeve: "#171b24", pants: "#252a35",
  shoes: "#f2f0e9", hat: "none", hair: "#17120f", trim: "#d83b35"
};
const CHILD: Outfit = {
  skin: "#e0ad82", shirt: "#e5b43e", sleeve: "#e5b43e", pants: "#315b8c",
  shoes: "#f2f0e9", hat: "none", hair: "#211710", trim: "#ffffff"
};

const Lamp: React.FC<{lit:boolean; flicker?:number}> = ({lit,flicker=0}) => <>
  <mesh geometry={box(0.28,7.2,0.28,0.05)} material={metal("#343a42")} position={[5,3.6,-2]} />
  <mesh geometry={box(1.6,0.22,0.22,0.04)} material={metal("#343a42")} position={[5.7,6.85,-2]} />
  <mesh geometry={box(0.75,0.55,0.7,0.08)} material={plastic("#4b535a")} position={[6.05,6.45,-2]} />
  <mesh geometry={sphere(0.42,20,12)} material={glow(lit?"#ffe6a0":"#454d59",lit?2.6+Math.sin(flicker*18)*0.35:0.15)} position={[6.05,6.4,-2]} />
</>;

const Street: React.FC<{phase:"rain"|"after"|"bright"; lamp:boolean; t:number}> = ({phase,lamp,t}) => <>
  <Ground tex="grass" size={150} rep={20} tint={phase==="rain"?"#6c7784":phase==="bright"?"#b4c47b":"#9da78a"} />
  <House pos={[-14,0,-18]} w={12} d={10} h={7} wall={phase==="rain"?"#777e89":"#e0c7a0"} />
  <House pos={[18,0,-23]} w={10} d={9} h={6} wall="#e9d7bb" />
  <Tree pos={[-27,0,-13]} s={1.2} kind="round"/><Tree pos={[-19,0,-8]} s={0.9} kind="round"/>
  <Tree pos={[25,0,-13]} s={1.25} kind="round"/><Tree pos={[29,0,-22]} s={1} kind="cypress"/>
  <mesh geometry={box(7,0.22,52,0.04)} material={plastic(phase==="rain"?"#535a64":"#827765")} position={[0,0.12,4]} />
  {[-3.2,3.2].map(x=><mesh key={x} geometry={box(0.18,1.1,0.18,0.03)} material={plastic("#d3b16c")} position={[x,0.65,4]} />)}
  <Lamp lit={lamp} flicker={t}/>
  {phase==="rain"?<>{Array.from({length:16},(_,i)=><mesh key={i} geometry={box(0.04,1.2,0.04,0.01)} material={plastic("#8fa8bf")} position={[-18+i*2.4,2.5+Math.sin(t*5+i)*0.3,8-(i%5)*4]} rotation={[0.12,0,0.18]} />)}</>:null}
</>;

const SHOTS: ShotDef[] = [
 {at:0,set:"rasta-street-wide",look:"night",cam:{p:[[12,8,17],[9,5,12]],t:[[1,3,0],[1,3,0]],fov:[52,44]},render:({tl})=><><Street phase="rain" lamp={false} t={tl}/><Avatar o={HERO} pose={P.think(tl)} expr="worried" pos={[-2,0,3]} yaw={0.2}/></>},
 {at:6.2,set:"rasta-child-close",look:"night",cam:{p:[[2,4,10],[1,3.2,7]],t:[[2,2.4,1],[2,2.4,1]],fov:[38,32]},punch:[{at:7.2,amt:0.12}],render:({tl})=><><Street phase="rain" lamp={false} t={tl}/><Avatar o={HERO} pose={P.shocked(tl)} expr="worried" pos={[-1,0,2]}/><Avatar o={CHILD} pose={P.shocked(tl)} expr="shock" pos={[3,0,1]} scale={0.72}/></>},
 {at:12.8,set:"rasta-turn-back",look:"dusk",cam:{p:[[8,4,13],[5,3.5,9]],t:[[0,2.5,1],[-1,2.5,1]],fov:[45,38]},render:({tl})=><><Street phase="after" lamp={false} t={tl}/><Avatar o={HERO} pose={P.run(tl,1.4)} expr="determined" pos={[3-tl*1.1,0,3]} yaw={-0.35}/></>},
 {at:14.8,set:"rasta-repair-close",look:"dusk",cam:{p:[[4,3.3,8],[2.5,2.8,6]],t:[[5,4,0],[5,4,0]],fov:[36,30]},punch:[{at:18.2,amt:0.1}],render:({tl})=><><Street phase="after" lamp={false} t={tl}/><Avatar o={HERO} pose={P.pull(tl,0.4)} expr="determined" pos={[2,0,2]} yaw={0.35}/><mesh geometry={box(0.18,1.8,0.18,0.03)} material={metal("#c6cbd1")} position={[3.2,1.4,2.2]} rotation={[0,0,0.45+Math.sin(tl*5)*0.1]}/></>},
 {at:24.2,set:"rasta-lamp-payoff",look:"golden",cam:{p:[[10,6,13],[6,4.5,9]],t:[[4,4,0],[5,5,0]],fov:[46,36]},render:({tl})=><><Street phase="bright" lamp={true} t={tl}/><Avatar o={HERO} pose={P.explain(tl)} expr="grin" pos={[-1,0,2]}/><Avatar o={CHILD} pose={P.cheer(tl,0.6)} expr="grin" pos={[3,0,1]} scale={0.72}/></>},
 {at:29.8,set:"rasta-ending-warm",look:"golden",cam:{p:[[2,7,16],[0,5,12]],t:[[1,3,0],[1,3,0]],fov:[44,34]},punch:[{at:32.5,amt:0.1}],render:({tl})=><><Street phase="bright" lamp={true} t={tl}/><Avatar o={HERO} pose={P.cheer(tl)} expr="grin" pos={[-1,0,2]}/><Avatar o={CHILD} pose={P.cheer(tl,1.2)} expr="grin" pos={[3,0,1]} scale={0.72}/></>}
];

// Cut points are aligned to narration cues, and actions now follow the story beats.
const cues=NARRATION_CUES;
const starts=[0,6.2,12.8,14.8,24.2,29.8];
const mapped=(SHOTS as ShotDef[]).map((s,i)=>({...s,at:cues.find(c=>c.s===starts[i])?.s ?? starts[i]}));

export const RastaAutopilot = createFilm({
 shots:mapped,captions:makeCaptions({words:cues.map(c=>({...c}))}),vo:"audio/rasta-narasi.mp3",
 offset:0,voLen:36,tail:2,
 caption:{size:58,top:0.72}
});
