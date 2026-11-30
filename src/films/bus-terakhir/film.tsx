// RASTA — Bus Terakhir Jam 12 Malam. Visual diperhalus; cerita, shot, timing, audio, caption tetap.
import React from "react";
import { createFilm, type ShotDef } from "../../engine/Film.tsx";
import { Ground, S } from "../../engine/parts.tsx";
import { box, sphere, cyl, torus } from "../../engine/geo.ts";
import { plastic, glow, metal } from "../../engine/mats.ts";
import { makeCaptions } from "../../engine/captions.ts";
import rawWords from "./words.json";

const busPaint = plastic("#182638", 0.38);
const glass = plastic("#172d40", 0.18);
const rubber = plastic("#080b10", 0.9);
const skin = plastic("#b98565");
const darkCloth = plastic("#171c25");
const paleCloth = plastic("#b9b5a9");
const lamp = glow("#f6d99a", 2.5);
const chrome = metal("#a9b8c8", 0.22);
const warm = glow("#ffb45c", 1.8);
const coat = plastic("#252c38", 0.82);
const ghostSkin = plastic("#c6ccd3", 0.7);

const Person: React.FC<{x:number;y?:number;z:number;ghost?:boolean;turn?:number}> = ({x,y=0,z,ghost=false,turn=0}) => (
 <group position={[x,y,z]} rotation={[0,turn,0]}>
  {/* Siluet manusia halus: badan, leher, kepala, rambut, mata, lengan dan kaki */}
  <mesh geometry={sphere(0.58,32,24)} material={ghost?paleCloth:darkCloth} position={[0,2.12,0]} scale={[0.86,1.34,0.72]} {...S}/>
  <mesh geometry={cyl(0.17,0.19,0.32,24)} material={ghost?plastic("#b9c2c7",0.8):skin} position={[0,2.95,0]} {...S}/>
  <mesh geometry={sphere(0.46,32,24)} material={ghost?plastic("#b9c2c7",0.8):skin} position={[0,3.34,0.03]} {...S}/>
  <mesh geometry={sphere(0.48,32,20)} material={plastic(ghost?"#343b47":"#11151a")} position={[0,3.56,-0.08]} scale={[1.02,0.56,1]} {...S}/>
  <mesh geometry={sphere(0.11,18,12)} material={ghost?ghostSkin:skin} position={[-0.43,3.28,0.02]} {...S}/>
  <mesh geometry={sphere(0.11,18,12)} material={ghost?ghostSkin:skin} position={[0.43,3.28,0.02]} {...S}/>
  <mesh geometry={sphere(0.13,18,12)} material={ghost?ghostSkin:skin} position={[0,3.22,0.43]} scale={[0.75,0.9,0.8]} {...S}/>
  <mesh geometry={sphere(0.22,24,16)} material={plastic(ghost?"#424a55":"#0c1015")} position={[0.28,3.63,0.12]} scale={[0.85,0.55,0.9]} {...S}/>
  <mesh geometry={box(0.18,0.65,0.16,0.08)} material={coat} position={[0,2.5,0.38]} {...S}/>
  <mesh geometry={sphere(0.13,16,12)} material={plastic("#c4b89c")} position={[0,2.68,0.4]} scale={[1.5,0.55,0.5]} {...S}/>
  {[2.45,2.2,1.95].map(yy=><mesh key={yy} geometry={sphere(0.035,10,8)} material={chrome} position={[0,yy,0.42]} />)}
  <mesh geometry={sphere(0.075,16,12)} material={plastic("#11151a")} position={[-0.16,3.34,0.42]}/>
  <mesh geometry={sphere(0.075,16,12)} material={plastic("#11151a")} position={[0.16,3.34,0.42]}/>
  <mesh geometry={sphere(0.12,16,12)} material={plastic("#30201d")} position={[0,3.12,0.42]} scale={[1,0.38,0.5]}/>
  <mesh geometry={sphere(0.24,20,16)} material={ghost?paleCloth:darkCloth} position={[-0.58,2.35,0]} scale={[0.62,1.5,0.58]} {...S}/>
  <mesh geometry={sphere(0.24,20,16)} material={ghost?paleCloth:darkCloth} position={[0.58,2.35,0]} scale={[0.62,1.5,0.58]} {...S}/>
  <mesh geometry={sphere(0.24,20,16)} material={darkCloth} position={[-0.32,0.72,0]} scale={[0.58,1.28,0.58]} {...S}/>
  <mesh geometry={sphere(0.24,20,16)} material={darkCloth} position={[0.32,0.72,0]} scale={[0.58,1.28,0.58]} {...S}/>
 </group>
);

const BusExterior: React.FC<{t:number}> = ({t}) => (
 <group position={[0,0,-4]}>
  <mesh geometry={box(7,4.6,13,0.85,5)} material={busPaint} position={[0,2.8,0]} {...S}/>
  <mesh geometry={box(6.2,1.35,0.08,0.25,5)} material={glass} position={[0,3.35,6.55]}/>
  {[-2.25,-0.75,0.75,2.25].map(x=><mesh key={x} geometry={box(1.05,1.25,0.1,0.2,5)} material={glass} position={[x,3.35,-6.56]}/>)}
  {[-2.5,2.5].map(x=><mesh key={x} geometry={box(0.7,0.35,0.12)} material={lamp} position={[x,1.35,6.58]}/>)}
  {[-2.3,2.3].map(x=><group key={x} position={[x,0.7,3.7]}><mesh geometry={cyl(0.72,0.72,0.48,32)} material={rubber} rotation={[Math.PI/2,0,0]} {...S}/><mesh geometry={cyl(0.42,0.42,0.5,32)} material={metal("#394553")} rotation={[Math.PI/2,0,0]} {...S}/><mesh geometry={cyl(0.18,0.18,0.52,24)} material={chrome} rotation={[Math.PI/2,0,0]} {...S}/></group>)}
  <mesh geometry={box(6.4,0.18,0.3)} material={metal("#b5bdc7")} position={[0,0.45,0]}/>
 </group>
);

const Cabin: React.FC<{t:number;passenger?:boolean}> = ({t,passenger=false}) => (
 <group>
  <mesh geometry={box(10,0.25,17)} material={plastic("#252b34")} position={[0,0,-1]}/>
  <mesh geometry={box(10,6,0.35)} material={busPaint} position={[0,3,-9.2]}/>
  <mesh geometry={box(9.5,2.2,0.12)} material={glass} position={[0,4,-8.98]}/>
  <mesh geometry={box(0.25,5.8,17,0.12,3)} material={busPaint} position={[-5,3,-1]}/>
  <mesh geometry={box(0.25,5.8,17)} material={busPaint} position={[5,3,-1]}/>
  {[-3.5,-0.5,2.5,5.5].map((z,i)=><group key={z} position={[0,0,z]}>
    {[-3.2,3.2].map(x=><group key={x} position={[x,0,0]}>
      <mesh geometry={box(2.2,0.6,2,0.28,5)} material={plastic("#343d49")} position={[0,0.65,0]}/>
      <mesh geometry={box(2.2,2.1,0.55,0.28,5)} material={plastic("#414b59")} position={[0,1.9,-0.72]}/>
    </group>)}
  </group>)}
  <mesh geometry={box(2.8,0.5,1.6)} material={plastic("#10151d")} position={[0,1.15,6.6]}/>
  <mesh geometry={box(0.16,1.2,0.16)} material={metal("#7c8794")} position={[0,1.9,6.4]}/>
  <Person x={0} z={5.6} />
  {passenger?<Person x={0.2} z={-5.2} ghost turn={Math.PI}/> : null}
  <pointLight position={[0,5,0]} intensity={passenger?3:9} distance={20} color={passenger?"#a7b9ff":"#d7e5ff"}/>
 </group>
);

const Road: React.FC = () => (
 <>
  <Ground tex="cobble" size={240} rep={36} tint="#252a34"/>
  <mesh geometry={box(12,0.08,180)} material={plastic("#111821")} position={[0,0.05,-35]}/>
  {[-8,8].map(x=><mesh key={x} geometry={box(0.18,0.12,180)} material={plastic("#d4c58b")} position={[x,0.1,-35]}/>)}
  {[-18,18].map(x=><group key={x} position={[x,0,-25]}>
    <mesh geometry={box(0.35,8,0.35)} material={metal("#343a43")} position={[0,4,0]}/>
    <mesh geometry={sphere(0.55,16,10)} material={glow("#d6e4ff",1.1)} position={[0,8,0]}/>
  </group>)}
 </>
);

const Shots: ShotDef[] = [
 {at:0,set:"bus-night",look:"night",cam:{p:[[0,4,15],[0,4,12]],t:[[0,3,-2],[0,3,-3]],fov:[40,34]},punch:[{at:2,amt:0.14}],render:({T})=><><Road/><BusExterior t={T}/></>},
 {at:7,set:"mirror",look:"interior",cam:{p:[[0,5,9],[0,4.5,8]],t:[[0,3,-4],[0,3,-5]],fov:[42,35]},punch:[{at:8,amt:0.16}],render:({T})=><><Cabin t={T} passenger/><mesh geometry={box(1.8,0.08,0.65)} material={metal("#8d9aa8")} position={[0,5.4,5.4]} rotation={[-0.2,0,0]}/></>},
 {at:16,set:"driver",look:"interior",cam:{p:[[3.8,4,8],[2.8,3.7,7]],t:[[0,3,5],[0,3,5]],fov:[36,32]},render:({T})=><Cabin t={T} passenger/>},
 {at:26,set:"ticket",look:"night",cam:{p:[[0,3,5],[0,2.7,3]],t:[[0,2,-2],[0,2,-2]],fov:[34,26]},punch:[{at:28,amt:0.18}],render:({T})=><><Cabin t={T} passenger/><mesh geometry={box(1.1,0.05,1.8)} material={plastic("#d8c69c")} position={[0,2.1,-2]} rotation={[0.3,0.1,0.15]}/><mesh geometry={box(0.04,0.02,0.4)} material={plastic("#6b4733")} position={[0,2.14,-2]}/></>},
 {at:36,set:"road-storm",look:"night",cam:{p:[[8,5,12],[5,4,8]],t:[[0,3,-12],[0,3,-18]],fov:[45,38]},shake:1.8,render:({T})=><><Road/><BusExterior t={T}/></>},
 {at:47,set:"monument",look:"night",cam:{p:[[7,5,14],[4,4,10]],t:[[0,3,-3],[0,3,-4]],fov:[42,35]},render:()=><><Road/><mesh geometry={box(3,4,0.5)} material={plastic("#6e737b")} position={[0,2,-5]}/><mesh geometry={box(2.3,0.7,0.12)} material={plastic("#aeb5bf")} position={[0,2.7,-4.7]}/></>},
 {at:59,set:"names",look:"interior",cam:{p:[[2,3,6],[1,2.6,4]],t:[[0,2,-1],[0,2,-2]],fov:[30,24]},punch:[{at:61,amt:0.2}],render:({T})=><><Cabin t={T}/><mesh geometry={box(2.2,2.8,0.12)} material={plastic("#4b4e54")} position={[0,2,-4.2]}/>{Array.from({length:7},(_,i)=><mesh key={i} geometry={box(1.5,0.06,0.08)} material={plastic(i===6?"#a52e35":"#c7c4ba")} position={[0,3.1-i*0.32,-4.1]}/>)}</>},
 {at:70,set:"empty-seat",look:"night",cam:{p:[[0,4,8],[0,3.5,6]],t:[[0,2,-4],[0,2,-5]],fov:[40,34]},render:({T})=><Cabin t={T}/>},
 {at:82,set:"twist",look:"night",cam:{p:[[0,4,9],[0,3.4,7]],t:[[0,3,-3],[0,3,-4]],fov:[38,29]},punch:[{at:84,amt:0.2}],render:({T})=><><Cabin t={T} passenger/><Person x={0} z={-5.2} ghost/><mesh geometry={box(2.2,0.08,0.65)} material={metal("#9ba5b2")} position={[0,5.2,5.4]} rotation={[-0.2,0,0]}/></>},
];

const CAPTIONS = makeCaptions(rawWords);
export const BusTerakhir = createFilm({shots:Shots,captions:CAPTIONS,offset:0,voLen:96,tail:1.2});
