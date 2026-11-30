// RASTA ANIMATION — original 3D short-film compositions.
import React from "react";
import { Composition } from "remotion";
import { Demo } from "./films/demo/film.tsx";
import { Konstantinopel } from "./films/konstantinopel/film.ts";
import { BusTerakhir } from "./films/bus-terakhir/film.tsx";
import { RastaAutopilot } from "./films/rasta-autopilot/film.tsx";
import type { FilmProps } from "./engine/Film.tsx";

const PREVIEW = { width: 540, height: 960, fps: 30 };
const FINAL = { width: 720, height: 1280, fps: 30 };
type Entry = { id: string; film: { Film: React.FC<FilmProps>; seconds: number } };
const FILMS: Entry[] = [
 { id:"Demo", film:Demo }, { id:"Konstantinopel", film:Konstantinopel },
 { id:"BusTerakhir", film:BusTerakhir }, { id:"RastaAutopilot", film:RastaAutopilot }
];
export const RemotionRoot: React.FC = () => <>{FILMS.map(({id,film})=><React.Fragment key={id}>
 <Composition id={`${id}Preview`} component={film.Film} durationInFrames={Math.ceil(film.seconds*PREVIEW.fps)} {...PREVIEW} defaultProps={{withVo:true,startAt:0}}/>
 <Composition id={`${id}Final`} component={film.Film} durationInFrames={Math.ceil(film.seconds*FINAL.fps)} {...FINAL} defaultProps={{withVo:false,startAt:0}}/>
 </React.Fragment>)}</>;
