'use client';

import { useEffect, useRef, useState } from 'react';
import type { QuestId } from '../life/model';
import type { Phrase } from '../story';
import { City } from '../life/City';
import { House } from '../life/House';
import { Market } from '../life/Market';
import { Drawer } from '../life/Panels';
import { foyer, homeRooms } from '../life/homeMotion';
import { useGameSession } from '../life/useGameSession';
import shared from '../life/Campaign.module.css';
import { CityMenu } from './CityMenu';
import { cityCommands, playCity, restartCity, resumeCity, startCity } from './cityGame';
import { PixelActivity } from './PixelActivity';
import s from './Pixel.module.css';

export default function DoDoGame({ player }: { player: string }) {
  const session = useGameSession({
    player, gameId: 'dodo', create: startCity, advance: playCity, restore: resumeCity,
  });
  const {
    saved, g, visible, menu, panel, setPanel, view, setView, step, hidden, animation,
    elapsed, muted, activeKey, toggleSound, stop, say, sync, warnings, conflict,
    line, open, restart, back, show, send,
  } = session;
  const [winter, setWinter] = useState(true);
  useEffect(() => {
    try {
      setWinter(localStorage.getItem('dodo:season') !== 'regular');
    } catch { /* The game also works when device storage is disabled. */ }
  }, []);
  function toggleWinter() {
    setWinter(!winter);
    try {
      localStorage.setItem('dodo:season', winter ? 'regular' : 'winter');
    } catch { /* Keep the preference for this session. */ }
  }
  const position = useRef(foyer);
  const [pin, setPin] = useState<'story' | QuestId>('story');
  const speak = (p: Phrase) => muted ? toggleSound(p) : say(p);
  const toggle = () => toggleSound(!menu && !animation ? line : undefined);
  const paused = hidden || !!panel;
  const common = { g: visible, muted, say: speak, warnings, send, paused };

  if (conflict) return <div className={s.conflict}>{conflict}</div>;
  if (menu) {
    return (
      <CityMenu
        winter={winter}
        toggleWinter={toggleWinter}
        game={saved}
        sync={sync}
        warnings={warnings}
        muted={muted}
        toggle={toggle}
        restart={() => {
          setPin('story');
          position.current = foyer;
          restart(restartCity(saved), 'map');
        }}
        play={(initial) => {
          position.current = saved.day > 1 && saved.time < 420 ? homeRooms.bedroom : foyer;
          open(undefined, initial);
        }}
      />
    );
  }

  function renderWorld() {
    if (!step && !visible.report && (view === 'map' || view === 'shopping:market')) {
      return (
        <City
          winter={winter}
          toggleWinter={toggleWinter}
          {...common}
          pin={pin}
          setPin={setPin}
          key={visible.at}
          initial={view.split(':')[1]}
          menu={back}
          toggle={toggle}
          close={(entering) => {
            stop();
            if (entering && visible.at === 'home') position.current = foyer;
            setView(!entering && view === 'shopping:market' ? 'shopping' : '');
          }}
          send={(key) => {
            if (!key.startsWith('dodo:')) position.current = foyer;
            send(key);
          }}
        />
      );
    }
    if (!step && !visible.report && !view && visible.at === 'home') {
      return (
        <House
          {...common}
          start={position.current}
          savePosition={(point) => { position.current = point; }}
          menu={back}
          toggle={toggle}
          navigate={(where) => {
            stop();
            if (where === 'words') show('Sổ từ');
            else setView(where === 'street' ? 'map' : where);
          }}
        />
      );
    }
    if (step ? step.room === 'market' : visible.at === 'market') {
      return (
        <Market
          {...common}
          after={animation && g}
          correct={!!animation?.correct}
          elapsed={animation?.elapsed ?? elapsed}
          trial={false}
          commands={cityCommands}
          leave={() => send('@leave')}
          practice={false}
          playing={!!activeKey}
          show={show}
          toggleSound={toggle}
          back={back}
          city={() => setView('map')}
          admin={null}
        />
      );
    }
    return (
      <PixelActivity
        winter={winter}
        session={session}
        speak={speak}
        toggle={toggle}
        wake={() => {
          position.current = homeRooms.bedroom;
          send('tomorrow');
        }}
      />
    );
  }

  return (
    <>
      {renderWorld()}
      {panel && panel !== 'Khám phá' && (
        <div className={shared.game + ' ' + s.tools}>
          <Drawer g={g} panel={panel} playerName="Tiểu Tuyết" say={speak} muted={muted}
            close={() => { stop(); setPanel(undefined); }} />
        </div>
      )}
    </>
  );
}
