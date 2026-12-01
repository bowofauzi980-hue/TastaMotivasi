// RASTA ANIMATION — portrait shorts and landscape cinematic films.
import React from "react";
import { Composition } from "remotion";
import { Demo } from "./films/demo/film.tsx";
import { Konstantinopel } from "./films/konstantinopel/film.ts";
import { BusTerakhir } from "./films/bus-terakhir/film.tsx";
import { RastaAutopilot } from "./films/rasta-autopilot/film.tsx";
import type { FilmProps } from "./engine/Film.tsx";

type Entry = { id: string; film: { Film: React.FC<FilmProps>; seconds: number }; width: number; height: number };
const FILMS: Entry[] = [
 { id:"Demo", film:Demo, width:720, height:1280 },
 { id:"Konstantinopel", film:Konstantinopel, width:720, height:1280 },
 { id:"BusTerakhir", film:BusTerakhir, width:720, height:1280 },
 { id:"RastaAutopilot", film:RastaAutopilot, width:1920, height:1080 }
];
export const RemotionRoot: React.FC = () => <>{FILMS.map(({id,film,width,height})=><React.Fragment key={id}>
 <Composition id={`${id}Preview`} component={film.Film} durationInFrames={Math.ceil(film.seconds*30)} width={Math.round(width/2)} height={Math.round(height/2)} fps={30} defaultProps={{withVo:true,startAt:0}}/>
 <Composition id={`${id}Final`} component={film.Film} durationInFrames={Math.ceil(film.seconds*30)} width={width} height={height} fps={30} defaultProps={{withVo:false,startAt:0}}/>
 </React.Fragment>)}</>;
