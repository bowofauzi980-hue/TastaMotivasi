// RobMotion — daftar komposisi. Preview 540×960 @30 dan Final 1080×1920 @60.
import React from "react";
import { Composition } from "remotion";
import { Demo } from "./films/demo/film.tsx";
import { Konstantinopel } from "./films/konstantinopel/film.ts";
import type { FilmProps } from "./engine/Film.tsx";

const PREVIEW = { width: 540, height: 960, fps: 30 };
const FINAL = { width: 1080, height: 1920, fps: 60 };

type Entry = { id: string; film: { Film: React.FC<FilmProps>; seconds: number } };

const FILMS: Entry[] = [
  { id: "Demo", film: Demo },
  { id: "Konstantinopel", film: Konstantinopel },
];

export const RemotionRoot: React.FC = () => (
  <>
    {FILMS.map(({ id, film }) => (
      <React.Fragment key={id}>
        <Composition id={`${id}Preview`} component={film.Film} durationInFrames={Math.ceil(film.seconds * PREVIEW.fps)} {...PREVIEW} defaultProps={{ withVo: true, startAt: 0 }} />
        <Composition id={`${id}Final`} component={film.Film} durationInFrames={Math.ceil(film.seconds * FINAL.fps)} {...FINAL} defaultProps={{ withVo: false, startAt: 0 }} />
      </React.Fragment>
    ))}
  </>
);
