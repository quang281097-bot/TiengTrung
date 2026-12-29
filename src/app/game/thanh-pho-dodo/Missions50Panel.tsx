'use client';

import { useMemo, useState } from 'react';
import Icon from '../../../components/ui/Icon';
import type { Phrase } from '../gameWords';
import { missionStep } from './careerCalls';
import { fieldBlock } from './missionField';
import { deliverySite, feastMeals } from './lakeFestival';
import { journeyLevels, level, word, type Game } from '../life/model';
import { place } from '../life/travel';
import { venues } from './districts';
import {
  journeyMissions,
  MISSION50_TIERS,
  mission50Status,
  target50,
  nextMission50,
  type Mission50,
} from './missions50';
import { residentByKey, spritePosition } from './residents';
import s from './Missions50Panel.module.css';
import { careers, needsCareer, professions, tradeOf, tradeStages } from './professions';
import { MissionQuestion } from './MissionQuestion';
import { sentenceMatches } from './wordOrder';

export function placeLabel(at: string): string {
  if (at === professions.farm.site) return 'Cầu thang xuống nông trại';
  const res = residentByKey.get(at);
  if (res) return res.name.vi;
  if (venues[at]) return venues[at].name.split('|')[1] ?? at;
  return place(at).vi;
}

// A finished mission that changes what the town offers says so.
export function missionNews(g: Game, id: number) {
  const trade = tradeOf(g);
  if (id === 5) return 'Từ giờ nút Hôm nay gợi ý việc làm thêm, câu cá và các chuyến đi trong phố.';
  if (id !== 8 || trade === 'farm') return '';
  return trade ? 'Đã mở ca bán hàng hằng ngày. Đến cửa tiệm trước 19:00 để nhận ca.'
    : 'Phỏng vấn thành công! Lịch hôm nay đã mở ca làm từ thứ Hai đến thứ Sáu.';
}

type Props = {
  g: Game;
  say: (p: Phrase) => void;
  send: (key: string) => void;
  muted: boolean;
  guide: (at: string) => void;
  initialMissionId?: number;
  point?: { x: number; y: number };
  story: () => void;
  daily: () => void;
  close: () => void;
  // On the street the questions are asked face to face, not in this list.
  talk?: () => void;
};

export function Missions50Panel({ g, say, send, muted, guide, initialMissionId, point, story, daily, close, talk }: Props) {
  const missions=journeyMissions(g);
  const trade=tradeOf(g);
  const tiers=MISSION50_TIERS.map(t=> trade && t.tier>=2 && t.tier<=8
    ? {...t,unlock:tradeStages[trade][t.tier-2]} : t);
  const [selecting,setSelecting]=useState(false);
  const completed = useMemo(() => new Set(g.dodoMissions50?.completed ?? []), [g.dodoMissions50?.completed]);
  const activeRun = g.dodoMissions50?.active;
  const nextUp = useMemo(() => nextMission50(g), [g]);

  const defaultMission =
    (initialMissionId ? missions[initialMissionId-1] : undefined) ??
    (activeRun ? missions[activeRun.id-1] : undefined) ??
    nextUp ??
    missions[49];

  const [selectedTier, setSelectedTier] = useState<number>(defaultMission.tier);
  const [selectedId, setSelectedId] = useState<number | null>(
    initialMissionId ?? activeRun?.id ?? null,
  );
  // Free practice stays local and never calls the payout reducer.
  const [practice, setPractice] = useState<{ id: number; step: number; wrong: number }>();

  const selectedMission: Mission50 | undefined = selectedId ? missions[selectedId-1] : undefined;
  const isSelectedActive = !!selectedMission && activeRun?.id === selectedMission.id;
  const replay = practice && practice.id === selectedId && completed.has(50) ? practice : undefined;
  const atTarget = !!point || !!replay;
  const activeStepIdx = replay?.step ?? (isSelectedActive ? activeRun.step : 0);
  const meal=g.dodoMissions50?.meal;
  const activeStep = useMemo(() => selectedMission && missionStep(selectedMission, activeStepIdx, g.day,meal),
    [selectedMission, activeStepIdx, g.day,meal]);
  const destination=(m:Mission50)=>m.id===48 ? deliverySite(meal) : m.at;
  const wrongCount = replay?.wrong ?? (isSelectedActive ? activeRun.wrong : 0);

  const tierMeta = tiers[selectedTier - 1];
  const tierMissions = useMemo(
    () => missions.filter((item) => item.tier === selectedTier),
    [selectedTier,missions],
  );

  const unlockedTiers = Math.floor(completed.size / 5);
  const currentMilestone =
    unlockedTiers > 0
      ? tiers[Math.min(unlockedTiers, 10) - 1].unlock
      : 'Bắt đầu hành trình Chặng 1 (NV 1–5)';

  function openMission(mission: Mission50) {
    setPractice(undefined);
    setSelectedTier(mission.tier);
    setSelectedId(mission.id);
  }

  function startAndOpen(mission: Mission50) {
    send(`dodo:m50:start:${mission.id}`);
    if (talk) return guide(target50(g, mission));
    setSelectedTier(mission.tier);
    setSelectedId(mission.id);
  }

  function submitAnswer(payload: string) {
    if (replay && activeStep && selectedMission) {
      const expected = activeStep.mode === 'number' ? activeStep.answers[0]
        : activeStep.mode === 'pack' ? activeStep.stock!.map(l=>l.count).join(',')
        : '0';
      const solved = activeStep.mode === 'arrange'
        ? sentenceMatches(activeStep.answers, payload.split(',').map(Number)) : payload === expected;
      const next = selectedMission.steps.findIndex((s, i) => i > activeStepIdx && s.mode !== 'check');
      setPractice(!solved ? { ...replay, wrong: replay.wrong + 1 }
        : next < 0 ? undefined : { ...replay, step: next });
      return;
    }
    if (!selectedMission || !isSelectedActive || !point) return;
    send(`dodo:m50:solve:${selectedMission.id}:${activeRun.step}:${point.x}:${point.y}:${payload}`);
  }

  const canChoose=completed.size>=5 && completed.size<=40 && !activeRun;
  const serving=g.today.service.guests>0 && !g.today.paid;
  if (canChoose && !serving && (needsCareer(g) || selecting)) return <section className={s.wrap}>
    <div className={s.summary}>
      <strong>Đã xong {completed.size}/50 · Tiểu Tuyết muốn làm nghề gì?</strong>
      <span>Mỗi nghề có 35 nhiệm vụ riêng. Từ nhiệm vụ 41, cả bốn đường cùng dẫn đến bữa tiệc bên hồ.</span>
      <small>Đổi nghề giữa hai nhiệm vụ đến hết NV 40. Mỗi nghề nhớ riêng tiến độ. Việc làm thêm trong nút Hôm nay luôn mở.</small>
    </div>
    <div className={s.careers}>
      {careers.map(key=>{
        const job=professions[key];
        const mentor=residentByKey.get(job.mentor);
        return <button type="button" key={key} aria-pressed={key===g.dodoMissions50?.path} onClick={()=>{
          const current=key===(g.dodoMissions50?.path??(completed.size>5?'cafe':undefined));
          if (!current) send('dodo:m50:'+(completed.size===5?'choose':'switch')+':'+key);
          setSelecting(false);
          const next=(current?completed.size:g.dodoMissions50?.pausedCareers?.[key]??5)+1;
          setSelectedTier(Math.ceil(next/5));
          setSelectedId(next);
        }}>
          {mentor && <span className={s.avatar} aria-hidden><i style={{backgroundPosition:spritePosition(mentor.tile)}}/></span>}
          <strong>{job.name}</strong>
          <span lang="zh-CN">{job.zh}</span>
          <small>{job.intro}</small>
          <b>{key===g.dodoMissions50?.path?'Tiếp tục':g.dodoMissions50?.pausedCareers?.[key]?'Quay lại NV '+(g.dodoMissions50.pausedCareers[key]!+1):'Chọn nghề này'} →</b>
        </button>;
      })}
    </div>
  </section>;
  return (
    <div className={s.wrap}>
      {/* Overall 50-Mission Progress Header */}
      <div className={s.summary}>
        <div className={s.summaryTop}>
          <div>
            <small>50 NHIỆM VỤ THÀNH PHỐ · HSK 1 → HSK 6</small>
            <strong>Đã hoàn thành {completed.size}/50 nhiệm vụ</strong>
          </div>
          {nextUp && (
            <button
              type="button"
              className={s.nextJumpBtn}
              onClick={() => openMission(nextUp)}
            >
              NV #{nextUp.id}: {nextUp.title} →
            </button>
          )}
        </div>
        <progress className={s.bar} value={completed.size} max={50} aria-label="Tiến độ 50 nhiệm vụ" />
        <p className={s.unlockLine}>
          Cấp {level(g)} · {g.xp.toLocaleString('vi-VN')} XP · {trade ? professions[trade].name :
            completed.size<5 ? 'Chọn nghề sau NV 05' : 'Quán cà phê · C'+g.career} · {currentMilestone}
          {completed.has(50) && ' · Người giữ lửa bên hồ'}
        </p>
      </div>

      {canChoose && (serving
        ? <small>Hãy kết thúc ca cà phê và nhận lương trước khi đổi nghề.</small>
        : <button type="button" className={s.secondaryBtn} onClick={()=>setSelecting(true)}>Đổi nghề · Giữ tiến độ từng nhánh</button>)}
      {/* Active / Selected Mission Runner View */}
      {selectedMission ? (
        <div className={s.detail}>
          <div className={s.detailTop}>
            <button type="button" className={s.backBtn} onClick={() => setSelectedId(null)}>
              <Icon name="arrow-left" size={15} /> Danh sách 50 nhiệm vụ
            </button>
            <span className={s.hskBadge}>{selectedMission.hsk}</span>
            {selectedMission.milestone && <span className={s.milestoneBadge}>★ Mốc {selectedMission.id}</span>}
          </div>

          <div className={s.missionHead}>
            {residentByKey.get(selectedMission.speaker) && (
              <span className={s.avatar} aria-hidden>
                <i
                  style={{
                    backgroundPosition: spritePosition(residentByKey.get(selectedMission.speaker)!.tile),
                  }}
                />
              </span>
            )}
            <div>
              <small>
                Chặng {selectedMission.tier} (NV {selectedMission.tierRange}) · {placeLabel(destination(selectedMission))}
              </small>
              <h3>
                #{selectedMission.id} · {selectedMission.title}
              </h3>
            </div>
          </div>

          <p className={s.missionSummary}>{selectedMission.summary}</p>
          {selectedMission.tier===9 && <div className={s.journal} aria-label="Sổ manh mối">
            <b>Sổ manh mối · Chuyến hàng đêm</b>
            <div>{['Dây chuông · 3 nút','Vé gửi · Bến 1','Dấu lá · Thùng 8','Bản đồ · Vườn quả'].map((note,i)=>
              <span key={note} data-found={completed.has(41+i)}>{completed.has(41+i)?note:'? · NV '+(41+i)}</span>)}</div>
          </div>}
          {selectedMission.tier===10 && meal && <div className={s.journal}>
            <b>{meal===feastMeals[0]?'Bánh trứng ngô':'Bánh mì nướng trứng phô mai'} → {placeLabel(deliverySite(meal))}</b>
            {(completed.has(48) || (activeRun?.id===48 && activeRun.step>=2)) && <span>✓ Đã nhận thư gửi bà Lâm</span>}
          </div>}
          <small>Gặp {placeLabel(selectedMission.speaker)} · {selectedMission.steps.length} bước · Cần {journeyLevels[selectedMission.id - 1].toLocaleString('vi-VN')} XP</small>

          <details className={s.itinerary}>
            <summary>Các bước và địa điểm</summary>
            <ol>
              {selectedMission.steps.map((step, i) => (
                <li key={i} aria-current={isSelectedActive && i === activeStepIdx ? 'step' : undefined}>
                  {(completed.has(selectedMission.id) || (isSelectedActive && i < activeStepIdx)) && '✓ '}
                  {step.task} · {placeLabel(missionStep(selectedMission,i,g.day,meal).at ?? selectedMission.at)}
                </li>
              ))}
            </ol>
          </details>
          <div className={s.rewards}>
            <b>{g.dodoMissions50?.paid?.includes(selectedMission.id) && 'Đã nhận trước · '}+{selectedMission.xp} XP</b>
            <b>+¥{selectedMission.yuan}</b>
            <span>Mốc chặng: {selectedMission.unlock}</span>
          </div>

          {(() => {
            const status = mission50Status(g, selectedMission.id);
            if (status === 'done' && !replay) {
              const following = missions[selectedMission.id];
              return (
                <div className={s.doneBox} role="status">
                  <strong>✓ Đã hoàn thành nhiệm vụ #{selectedMission.id}!</strong>
                  <p>
                    {missionNews(g, selectedMission.id) || (selectedMission.id === 50
                      ? 'Người giữ lửa bên hồ · Bạn đã mở luyện lại tự do và nhận bưu thiếp kỷ niệm.'
                      : `Bạn đã nhận +${selectedMission.xp} XP và +¥${selectedMission.yuan}.`)}
                  </p>
                  {selectedMission.id===50 && <div className={s.postcard}>
                    <b lang="zh-CN">湖畔团圆 · 多多城</b>
                    <div className={s.lakePhoto} role="img" aria-label="Tiểu Tuyết và bà Lâm bên hồ dưới dây đèn lồng">
                      <i style={{backgroundPosition:spritePosition(3)}}/><i/>
                    </div>
                    <strong>Tiểu Tuyết, lần này cháu cũng có mặt trong ảnh rồi!</strong>
                    <small>{meal===feastMeals[1]?'Gửi từ ca trực đêm ở phòng khám':'Gửi từ lớp học bên hồ'} · Nhà số 18</small>
                    <button type="button" onClick={()=>say(word('小雪，这次照片里也有你了！|Tiểu Tuyết, lần này cháu cũng có mặt trong ảnh rồi!'))}>♫ Nghe lời bà Lâm</button>
                  </div>}
                  <div className={s.doneBtns}>
                    {completed.has(50) && (
                      <button type="button" className={s.secondaryBtn} onClick={() => setPractice({
                        id: selectedMission.id, step: selectedMission.steps.findIndex(s => s.mode !== 'check'), wrong: 0,
                      })}>Luyện lại tự do · Không cộng thưởng</button>
                    )}
                    {following && (
                      <button
                        type="button"
                        className={s.primaryBtn}
                        onClick={() => openMission(following)}
                      >
                        Nhiệm vụ #{following.id}: {following.title} →
                      </button>
                    )}
                    <button type="button" className={s.secondaryBtn} onClick={() => setSelectedId(null)}>
                      Xem toàn bộ 50 nhiệm vụ
                    </button>
                  </div>
                </div>
              );
            }

            if (status === 'locked') {
              if (selectedMission.id === nextUp?.id) return (
                <div className={s.lockedBox}>
                  <strong>Còn thiếu {(journeyLevels[selectedMission.id - 1] - g.xp).toLocaleString('vi-VN')} XP</strong>
                  <button type="button" className={s.secondaryBtn} onClick={daily}>Làm nhiệm vụ hằng ngày</button>
                </div>
              );
              return (
                <div className={s.lockedBox}>
                  <Icon name="lock" size={18} />
                  <div>
                    <strong>Cần hoàn thành nhiệm vụ #{selectedMission.id - 1} trước</strong>
                    <p>Hoàn thành nhiệm vụ trước để tiếp tục hành trình.</p>
                  </div>
                  {nextUp && (
                    <button type="button" className={s.primaryBtn} onClick={() => openMission(nextUp)}>
                      Tới NV #{nextUp.id} →
                    </button>
                  )}
                </div>
              );
            }

            if (!isSelectedActive && !replay) {
              return (
                <div className={s.startActions}>
                  <button
                    type="button"
                    className={s.primaryBtn}
                    onClick={() => startAndOpen(selectedMission)}
                  >
                    Bắt đầu nhiệm vụ #{selectedMission.id} →
                  </button>
                  {!talk && <button
                    type="button"
                    className={s.secondaryBtn}
                    onClick={() => {
                      send(`dodo:m50:start:${selectedMission.id}`);
                      guide(target50(g, selectedMission));
                    }}
                  >
                    <Icon name="target" size={15} /> Dẫn đường tới {placeLabel(target50(g, selectedMission))}
                  </button>}
                </div>
              );
            }

            if (!activeStep) return null;
            const dest = target50(g, selectedMission);
            const reason = fieldBlock(g, activeStep);
            if (talk && point && !replay) return (
              <div className={s.challenge}>
                <strong>Bước {activeStepIdx + 1}/{selectedMission.steps.length} · {activeStep.task}</strong>
                {reason && <p>{reason}</p>}
                <button type="button" className={s.primaryBtn} onClick={talk}>Làm tiếp tại {placeLabel(dest)} →</button>
              </div>
            );
            if (!atTarget || activeStep.mode === 'check') return (
              <div className={s.challenge} aria-live="polite">
                <strong>Bước {activeStepIdx + 1}/{selectedMission.steps.length} · {activeStep.task}</strong>
                <p>{placeLabel(dest)} · {reason || (point ? 'Đã tới đúng điểm.' : 'Hãy đến đúng vị trí để tiếp tục.')}</p>
                {reason && activeStep.chapter ? (
                  <button type="button" className={s.primaryBtn} onClick={story}>Mở Câu chuyện</button>
                ) : !point ? (
                  <button type="button" className={s.primaryBtn} onClick={() => guide(dest)}>{selectedMission.id === 1 && activeStep.condition === 'arrive' ? 'Theo bà Lâm về nhà số 18' : 'Dẫn đường tới ' + placeLabel(dest)}</button>
                ) : reason ? (
                  <button type="button" className={s.secondaryBtn} onClick={close}>Trở lại phố để thực hiện</button>
                ) : (
                  <button type="button" className={s.primaryBtn} onClick={() => submitAnswer('confirm')}>
                    {activeStep.condition === 'meet' ? 'Gặp ' + placeLabel(dest)
                      : activeStep.condition === 'letter' ? 'Trao hộp bánh · Nhận thư'
                      : activeStep.condition === 'lake' ? 'Ghi vào sổ hành trình' : 'Xác nhận hoàn thành bước này'}
                  </button>
                )}
              </div>
            );
            return (
              <div className={s.challenge}>
                <div className={s.stepBar}>
                  <span>
                    Bước {activeStepIdx + 1}/{selectedMission.steps.length}
                  </span>
                  {replay ? <button type="button" className={s.guideInline} onClick={() => setPractice(undefined)}>Dừng luyện</button> : <button
                    type="button"
                    className={s.guideInline}
                    onClick={() => guide(target50(g, selectedMission))}
                  >
                    <Icon name="target" size={13} /> Xem trên phố
                  </button>}
                </div>

                <MissionQuestion key={selectedMission.id + ':' + activeStepIdx} id={selectedMission.id} index={activeStepIdx}
                  step={activeStep} wrong={wrongCount} muted={muted} say={say} submit={submitAnswer} />
              </div>
            );
          })()}
        </div>
      ) : (
        <>
          {/* 10 Tier Tabs */}
          <div className={s.tierGrid} role="tablist" aria-label="10 chặng nhiệm vụ">
            {tiers.map((t) => {
              const doneInTier = missions.filter((item) => item.tier === t.tier && completed.has(item.id)).length;
              return (
                <button
                  key={t.tier}
                  type="button"
                  role="tab"
                  aria-selected={selectedTier === t.tier}
                  className={s.tierTab}
                  data-complete={doneInTier === 5}
                  onClick={() => setSelectedTier(t.tier)}
                >
                  <b>NV {t.range}</b>
                  <small>
                    {doneInTier}/5 · {t.hsk}
                  </small>
                </button>
              );
            })}
          </div>

          {completed.size<5 && selectedTier>=2 && selectedTier<=8 ? <div className={s.summary}>
            <strong>Chặng {selectedTier} · Chọn nghề sau nhiệm vụ 05</strong>
            {careers.map(key=><span key={key}>{professions[key].name} · {key==='cafe' ? tierMeta.unlock : tradeStages[key][selectedTier-2]}</span>)}
          </div> : <>
          <div className={s.tierBanner}>
            <strong>
              Chặng {tierMeta.tier} · NV {tierMeta.range} ({tierMeta.hsk})
            </strong>
            <span>{tierMeta.unlock}</span>
          </div>

          {/* 5 Missions inside selected Tier */}
          <div className={s.missionList}>
            {tierMissions.map((item) => {
              const status = mission50Status(g, item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={s.missionCard}
                  data-status={status}
                  data-milestone={item.milestone}
                  onClick={() => openMission(item)}
                >
                  <span className={s.numBadge}>{status === 'done' ? '✓' : item.id}</span>
                  <div className={s.cardBody}>
                    <div className={s.cardHead}>
                      <strong>{item.title}</strong>
                      <em>{item.hsk}</em>
                      {item.milestone && <b className={s.starTag}>★ Mốc</b>}
                    </div>
                    <p>{item.summary}</p>
                    <small>
                      📍 {placeLabel(destination(item))} · +{item.xp} XP · +¥{item.yuan}
                    </small>
                  </div>
                  <span className={s.statusTag}>
                    {status === 'done'
                      ? 'Xong'
                      : status === 'active'
                        ? 'Đang làm'
                        : status === 'available'
                          ? 'Chơi ngay'
                          : 'Khóa'}
                  </span>
                </button>
              );
            })}
          </div>
          </>}
        </>
      )}
    </div>
  );
}
