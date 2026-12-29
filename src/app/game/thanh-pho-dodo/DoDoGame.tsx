'use client';

import { useEffect, useRef, useState } from 'react';
import { atCounter } from '../life/career';
import type { Game, QuestId } from '../life/model';
import type { Phrase } from '../gameWords';
import { House } from '../life/House';
import { Market } from '../life/Market';
import { Drawer } from '../life/Panels';
import { foyer, homeRooms } from '../life/homeMotion';
import { useGameSession } from '../life/useGameSession';
import shared from '../life/Campaign.module.css';
import { CityMenu } from './CityMenu';
import { NewCityMap } from './NewCityMap';
import { cityCommands, restartCity } from './cityGame';
import { PixelActivity } from './PixelActivity';
import { GameControls } from './GameControls';
import s from './Pixel.module.css';

export default function DoDoGame({ player, adminGame }: { player: string; adminGame?: Game }) {
  const session = useGameSession(player);
  const [preview, setPreview] = useState(false);
  // Keep the real session mounted, including any pending saves. The preview
  // uses a separate hook instance and is discarded when the admin exits.
  if (preview && adminGame && session.sync.status !== 'session') {
    return <AdminRun initial={adminGame} exit={() => setPreview(false)} />;
  }
  const enable = adminGame && session.sync.status !== 'session' ? () => {
    session.stop();
    setPreview(true);
  } : undefined;
  return <GameView session={session} toggleAdmin={enable} />;
}

function AdminRun({ initial, exit }: { initial: Game; exit: () => void }) {
  const session = useGameSession({ preview: initial });
  const end = () => { session.stop(); exit(); };
  return <GameView session={{ ...session, back: end }} toggleAdmin={end} adminActive />;
}

function GameView({ session, toggleAdmin, adminActive = false }: {
  session: ReturnType<typeof useGameSession>;
  toggleAdmin?: () => void;
  adminActive?: boolean;
}) {
  const {
    g, visible, menu, panel, setPanel, view, setView, step, hidden, animation,
    elapsed, muted, activeKey, toggleSound, stop, say, sync, warnings, conflict,
    line, open, restart, back, show, send,
  } = session;
  const [season, setSeason] = useState<'tet' | 'winter' | 'regular'>('regular');
  // Set for the session when the player picks free play in the menu.
  const [roam, setRoam] = useState(false);
  const invited=useRef(false);
  useEffect(()=>{
    if(invited.current || !menu || sync.status==='loading' || conflict)return;
    invited.current=true;
    if(window.location.hash==='#bon-mua' && !g.report && !g.queue.length && !atCounter(g)){setRoam(true);open('seasons')}
  },[menu,sync.status,conflict,g,open]);
  useEffect(() => {
    try {
      const saved = localStorage.getItem('dodo:season');
      if (saved === 'winter' || saved === 'regular' || saved === 'tet') setSeason(saved);
    } catch { /* The game also works when device storage is disabled. */ }
  }, []);
  const winter = season === 'winter';
  const tet = season === 'tet';
  function saveSeason(next: 'tet' | 'winter' | 'regular') {
    setSeason(next);
    try {
      localStorage.setItem('dodo:season', next);
    } catch { /* Keep the preference for this session. */ }
  }
  function toggleWinter() {
    saveSeason(winter ? 'regular' : 'winter');
  }
  function toggleTet() {
    saveSeason(tet ? 'regular' : 'tet');
  }
  const position = useRef(foyer);
  const [pin, setPin] = useState<'story' | QuestId>('story');
  const speak = (p: Phrase) => muted ? toggleSound(p) : say(p);
  const toggle = () => toggleSound(!menu && !animation ? line : undefined);
  const paused = hidden || !!panel || !!session.recall;
  const common = { g: visible, muted, say: speak, warnings, send, paused };

  if (conflict) return <div className={s.conflict}>{conflict}</div>;
  if (menu) {
    return (
      <CityMenu
        winter={winter}
        toggleWinter={toggleWinter}
        tet={tet}
        toggleTet={toggleTet}
        game={g}
        sync={sync}
        warnings={warnings}
        enableAdmin={toggleAdmin}
        muted={muted}
        toggle={toggle}
        restart={() => {
          setPin('story');
          position.current = homeRooms.bedroom;
          restart(restartCity(g, crypto.getRandomValues(new Uint32Array(1))[0]), 'map');
        }}
        play={(initial) => {
          position.current = g.time < 420 ? homeRooms.bedroom : foyer;
          setRoam(initial === 'seasons');
          open(initial);
        }}
      />
    );
  }

  function renderWorld() {
    if (!step && !visible.report && !atCounter(visible) && (view === 'map' || view === 'seasons' || view === 'shopping:market')) {
      return (
        <NewCityMap
          toggleAdmin={toggleAdmin}
          adminActive={adminActive}
          stopSpeech={stop}
          winter={winter}
          toggleWinter={toggleWinter}
          tet={tet}
          toggleTet={toggleTet}
          {...common}
          pin={pin}
          setPin={setPin}
          key={'new-' + visible.at}
          initial={view === 'shopping:market' ? 'market' : undefined}
          seasonsOpen={view==='seasons'}
          roam={roam}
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
            if (where === 'fridge' && g.dodoMissions50?.active?.id === 3) send('dodo:m50:fridge:3');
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
          commands={cityCommands}
          leave={() => send('@leave')}
          playing={!!activeKey}
          show={show}
          toggleSound={toggle}
          back={back}
          city={() => setView('map')}
        />
      );
    }
    return (
      <PixelActivity
        winter={winter}
        tet={tet}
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
    <GameControls paused={paused || !!activeKey || !!animation}>
      {renderWorld()}
      {adminActive && view !== 'map' && view !== 'shopping:market' && (
        <button className={s.exitPreview} type="button" onClick={toggleAdmin}>Thoát thử nghiệm admin</button>
      )}
      {session.recall}
      {panel && panel !== 'Khám phá' && (
        <div className={shared.game + ' ' + s.tools}>
          <Drawer g={g} panel={panel} playerName="Tiểu Tuyết" say={speak} muted={muted}
            close={() => { stop(); setPanel(undefined); }} />
        </div>
      )}
    </GameControls>
  );
}
