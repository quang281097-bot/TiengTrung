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
import { journeyText, useReading } from './Reading';
import { MissionQuestion } from './MissionQuestion';
import { sentenceMatches } from './wordOrder';

const jobIntros = {
  cafe:'学习菜单，轮班接待顾客，最后和林奶奶一起开店。',
  market:'跟小周一起配货、盘点、收银，接下街坊们的订单。',
  farm:'跟小敏种菜、养鱼、照顾动物，出售当季农产品。',
  fashion:'和许阿姨挑颜色、找尺码、换货，准备新系列。',
};

function placeZh(at: string) {
  if (at === professions.farm.site) return '农场入口';
  return residentByKey.get(at)?.name.text ?? venues[at]?.name.split('|')[0] ?? place(at).text;
}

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
  const {t:read,short}=useReading();
  const site=(at:string)=>short(placeZh(at),placeLabel(at));
  const term=(vi:string)=>read(journeyText(vi),vi);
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
      <strong>{completed.size}/50 · {read('小雪想做什么工作？','Tiểu Tuyết muốn làm nghề gì?')}</strong>
      <span>{read("每个职业有三十五个专属任务。从第四十一个任务起，大家一起去参加湖畔宴会。","Mỗi nghề có 35 nhiệm vụ riêng. Từ nhiệm vụ 41, cả bốn đường cùng dẫn đến bữa tiệc bên hồ.")}</span>
      <small>{read("前四十个任务之间可以换职业，进度分别保存。打开“今天”就能找兼职。","Đổi nghề giữa hai nhiệm vụ đến hết NV 40. Mỗi nghề nhớ riêng tiến độ. Việc làm thêm trong nút Hôm nay luôn mở.")}</small>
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
          <strong>{read(job.zh,job.name)}</strong>
          <span lang="zh-CN">{job.zh}</span>
          <small>{read(jobIntros[key],job.intro)}</small>
          <b>{key===g.dodoMissions50?.path?short('继续','Tiếp tục'):g.dodoMissions50?.pausedCareers?.[key]?short('回到任务','Quay lại NV')+' '+(g.dodoMissions50.pausedCareers[key]!+1):short('选择这个职业','Chọn nghề này')} →</b>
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
            <small>{read("城市任务 · HSK 1 → HSK 6","50 NHIỆM VỤ THÀNH PHỐ · HSK 1 → HSK 6")}</small>
            <strong>{short('已完成','Đã hoàn thành')} {completed.size}/50</strong>
          </div>
          {nextUp && (
            <button
              type="button"
              className={s.nextJumpBtn}
              onClick={() => openMission(nextUp)}
            >
              #{nextUp.id} · {term(nextUp.title)} →
            </button>
          )}
        </div>
        <progress className={s.bar} value={completed.size} max={50} aria-label="Tiến độ 50 nhiệm vụ" />
        <p className={s.unlockLine}>
          Lv.{level(g)} · {g.xp.toLocaleString('vi-VN')} XP · {trade ? short(professions[trade].zh,professions[trade].name) :
            completed.size<5 ? short('完成任务五后选职业','Chọn nghề sau NV 05') : short('咖啡店','Quán cà phê')+' · C'+g.career} · {unlockedTiers?short(journeyText(currentMilestone),currentMilestone):short('第一章','Chặng 1')}
          {completed.has(50) && short(' · 湖畔守灯人',' · Người giữ lửa bên hồ')}
        </p>
      </div>

      {canChoose && (serving
        ? <small>{read("先下班领工资，再换职业。","Hãy kết thúc ca cà phê và nhận lương trước khi đổi nghề.")}</small>
        : <button type="button" className={s.secondaryBtn} onClick={()=>setSelecting(true)}>{read("换职业 · 分别保存进度","Đổi nghề · Giữ tiến độ từng nhánh")}</button>)}
      {/* Active / Selected Mission Runner View */}
      {selectedMission ? (
        <div className={s.detail}>
          <div className={s.detailTop}>
            <button type="button" className={s.backBtn} onClick={() => setSelectedId(null)}>
              <Icon name="arrow-left" size={15} /> {short('任务列表','Danh sách 50 nhiệm vụ')}
            </button>
            <span className={s.hskBadge}>{selectedMission.hsk}</span>
            {selectedMission.milestone && <span className={s.milestoneBadge}>★ {short('里程碑','Mốc')} {selectedMission.id}</span>}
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
                {short('章节','Chặng')} {selectedMission.tier} ({selectedMission.tierRange}) · {site(destination(selectedMission))}
              </small>
              <h3>
                #{selectedMission.id} · {term(selectedMission.title)}
              </h3>
            </div>
          </div>

          <p className={s.missionSummary}>{term(selectedMission.summary)}</p>
          {selectedMission.tier===9 && <div className={s.journal} aria-label="Sổ manh mối">
            <b>{read("线索本 · 夜间货运","Sổ manh mối · Chuyến hàng đêm")}</b>
            <div>{['Dây chuông · 3 nút','Vé gửi · Bến 1','Dấu lá · Thùng 8','Bản đồ · Vườn quả'].map((note,i)=>
              <span key={note} data-found={completed.has(41+i)}>{completed.has(41+i)?short(['铃绳 · 三个结','托运单 · 一号站台','树叶标记 · 八号箱','地图 · 果园'][i],note):'? · '+(41+i)}</span>)}</div>
          </div>}
          {selectedMission.tier===10 && meal && <div className={s.journal}>
            <b>{short(meal,meal===feastMeals[0]?'Bánh trứng ngô':'Bánh mì nướng trứng phô mai')} → {site(deliverySite(meal))}</b>
            {(completed.has(48) || (activeRun?.id===48 && activeRun.step>=2)) && <span>{read("✓ 已收到给林奶奶的信","✓ Đã nhận thư gửi bà Lâm")}</span>}
          </div>}
          <small>{short('见','Gặp')} {site(selectedMission.speaker)} · {selectedMission.steps.length} {short('步 · 需要','bước · Cần')} {journeyLevels[selectedMission.id - 1].toLocaleString('vi-VN')} XP</small>

          <details className={s.itinerary}>
            <summary>{read("步骤与地点","Các bước và địa điểm")}</summary>
            <ol>
              {selectedMission.steps.map((step, i) => (
                <li key={i} aria-current={isSelectedActive && i === activeStepIdx ? 'step' : undefined}>
                  {(completed.has(selectedMission.id) || (isSelectedActive && i < activeStepIdx)) && '✓ '}
                  {term(step.task)} · {site(missionStep(selectedMission,i,g.day,meal).at ?? selectedMission.at)}
                </li>
              ))}
            </ol>
          </details>
          <div className={s.rewards}>
            <b>{g.dodoMissions50?.paid?.includes(selectedMission.id) && short('已领取 · ','Đã nhận trước · ')}+{selectedMission.xp} XP</b>
            <b>+¥{selectedMission.yuan}</b>
            <span>{term(selectedMission.unlock)}</span>
          </div>

          {(() => {
            const status = mission50Status(g, selectedMission.id);
            if (status === 'done' && !replay) {
              const following = missions[selectedMission.id];
              return (
                <div className={s.doneBox} role="status">
                  <strong>✓ {short('已完成任务','Đã hoàn thành nhiệm vụ')} #{selectedMission.id}!</strong>
                  <p>
                    {missionNews(g,selectedMission.id) ? term(missionNews(g,selectedMission.id)) : selectedMission.id===50
                      ? read('湖畔守灯人 · 已解锁自由练习，收到纪念明信片。','Người giữ lửa bên hồ · Bạn đã mở luyện lại tự do và nhận bưu thiếp kỷ niệm.')
                      : <>{short('获得','Bạn đã nhận')} +{selectedMission.xp} XP · +¥{selectedMission.yuan}</>}
                  </p>
                  {selectedMission.id===50 && <div className={s.postcard}>
                    <b lang="zh-CN">湖畔团圆 · 多多城</b>
                    <div className={s.lakePhoto} role="img" aria-label="Tiểu Tuyết và bà Lâm bên hồ dưới dây đèn lồng">
                      <i style={{backgroundPosition:spritePosition(3)}}/><i/>
                    </div>
                    <strong>{read("小雪，这次照片里也有你了！","Tiểu Tuyết, lần này cháu cũng có mặt trong ảnh rồi!")}</strong>
                    <small>{meal===feastMeals[1]?short('来自诊所夜班','Gửi từ ca trực đêm ở phòng khám'):short('来自湖边教室','Gửi từ lớp học bên hồ')} · {short('十八号','Nhà số 18')}</small>
                    <button type="button" onClick={()=>say(word('小雪，这次照片里也有你了！|Tiểu Tuyết, lần này cháu cũng có mặt trong ảnh rồi!'))}>{read("♫ 听林奶奶说","♫ Nghe lời bà Lâm")}</button>
                  </div>}
                  <div className={s.doneBtns}>
                    {completed.has(50) && (
                      <button type="button" className={s.secondaryBtn} onClick={() => setPractice({
                        id: selectedMission.id, step: selectedMission.steps.findIndex(s => s.mode !== 'check'), wrong: 0,
                      })}>{read("自由练习 · 无奖励","Luyện lại tự do · Không cộng thưởng")}</button>
                    )}
                    {following && (
                      <button
                        type="button"
                        className={s.primaryBtn}
                        onClick={() => openMission(following)}
                      >
                        {short('任务','Nhiệm vụ')} #{following.id} · {term(following.title)} →
                      </button>
                    )}
                    <button type="button" className={s.secondaryBtn} onClick={() => setSelectedId(null)}>
                      {short('全部五十个任务','Xem toàn bộ 50 nhiệm vụ')}
                    </button>
                  </div>
                </div>
              );
            }

            if (status === 'locked') {
              if (selectedMission.id === nextUp?.id) return (
                <div className={s.lockedBox}>
                  <strong>{short("还差","Còn thiếu")} {(journeyLevels[selectedMission.id - 1] - g.xp).toLocaleString('vi-VN')} XP</strong>
                  <button type="button" className={s.secondaryBtn} onClick={daily}>{read("做日常任务","Làm nhiệm vụ hằng ngày")}</button>
                </div>
              );
              return (
                <div className={s.lockedBox}>
                  <Icon name="lock" size={18} />
                  <div>
                    <strong>{short('请先完成任务','Cần hoàn thành nhiệm vụ trước')} #{selectedMission.id - 1}</strong>
                    <p>{read("完成上一个任务后再继续旅程。","Hoàn thành nhiệm vụ trước để tiếp tục hành trình.")}</p>
                  </div>
                  {nextUp && (
                    <button type="button" className={s.primaryBtn} onClick={() => openMission(nextUp)}>
                      {short('前往任务','Tới NV')} #{nextUp.id} →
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
                    {short('开始任务','Bắt đầu nhiệm vụ')} #{selectedMission.id} →
                  </button>
                  {!talk && <button
                    type="button"
                    className={s.secondaryBtn}
                    onClick={() => {
                      send(`dodo:m50:start:${selectedMission.id}`);
                      guide(target50(g, selectedMission));
                    }}
                  >
                    <Icon name="target" size={15} /> {short('带路去','Dẫn đường tới')} {site(target50(g, selectedMission))}
                  </button>}
                </div>
              );
            }

            if (!activeStep) return null;
            const dest = target50(g, selectedMission);
            const reason = fieldBlock(g, activeStep);
            if (talk && point && !replay) return (
              <div className={s.challenge}>
                <strong>{short('步骤','Bước')} {activeStepIdx + 1}/{selectedMission.steps.length} · {term(activeStep.task)}</strong>
                {reason && <p>{reason}</p>}
                <button type="button" className={s.primaryBtn} onClick={talk}>{short('继续','Làm tiếp tại')} {site(dest)} →</button>
              </div>
            );
            if (!atTarget || activeStep.mode === 'check') return (
              <div className={s.challenge} aria-live="polite">
                <strong>{short('步骤','Bước')} {activeStepIdx + 1}/{selectedMission.steps.length} · {term(activeStep.task)}</strong>
                <p>{site(dest)} · {short(reason?'请先完成本步要求。':point?'已到达。':'请先到达目的地。',reason || (point ? 'Đã tới đúng điểm.' : 'Hãy đến đúng vị trí để tiếp tục.'))}</p>
                {reason && activeStep.chapter ? (
                  <button type="button" className={s.primaryBtn} onClick={story}>{read("打开故事","Mở Câu chuyện")}</button>
                ) : !point ? (
                  <button type="button" className={s.primaryBtn} onClick={() => guide(dest)}>{selectedMission.id === 1 && activeStep.condition === 'arrive' ? read('跟林奶奶去十八号','Theo bà Lâm về nhà số 18') : read('带路去'+placeZh(dest),'Dẫn đường tới ' + placeLabel(dest))}</button>
                ) : reason ? (
                  <button type="button" className={s.secondaryBtn} onClick={close}>{read("回到街上完成任务","Trở lại phố để thực hiện")}</button>
                ) : (
                  <button type="button" className={s.primaryBtn} onClick={() => submitAnswer('confirm')}>
                    {activeStep.condition === 'meet' ? short('去见','Gặp ') + site(dest)
                      : activeStep.condition === 'letter' ? short('送点心，取信','Trao hộp bánh · Nhận thư')
                      : activeStep.condition === 'lake' ? short('记入日记','Ghi vào sổ hành trình') : short('确认完成','Xác nhận hoàn thành bước này')}
                  </button>
                )}
              </div>
            );
            return (
              <div className={s.challenge}>
                <div className={s.stepBar}>
                  <span>
                    {short('步骤','Bước')} {activeStepIdx + 1}/{selectedMission.steps.length}
                  </span>
                  {replay ? <button type="button" className={s.guideInline} onClick={() => setPractice(undefined)}>{read("停止练习","Dừng luyện")}</button> : <button
                    type="button"
                    className={s.guideInline}
                    onClick={() => guide(target50(g, selectedMission))}
                  >
                    <Icon name="target" size={13} /> {short('在街上查看','Xem trên phố')}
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
            <strong>{short('章节','Chặng')} {selectedTier} · {short('完成任务五后选职业','Chọn nghề sau nhiệm vụ 05')}</strong>
            {careers.map(key=><span key={key}>{short(professions[key].zh,professions[key].name)} · {term(key==='cafe' ? tierMeta.unlock : tradeStages[key][selectedTier-2])}</span>)}
          </div> : <>
          <div className={s.tierBanner}>
            <strong>
              {short('章节','Chặng')} {tierMeta.tier} · {tierMeta.range} ({tierMeta.hsk})
            </strong>
            <span>{term(tierMeta.unlock)}</span>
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
                      <strong>{term(item.title)}</strong>
                      <em>{item.hsk}</em>
                      {item.milestone && <b className={s.starTag}>★ {short('里程碑','Mốc')}</b>}
                    </div>
                    <p>{term(item.summary)}</p>
                    <small>
                      📍 {site(destination(item))} · +{item.xp} XP · +¥{item.yuan}
                    </small>
                  </div>
                  <span className={s.statusTag}>
                    {status === 'done'
                      ? short('完成','Xong')
                      : status === 'active'
                        ? short('进行中','Đang làm')
                        : status === 'available'
                          ? short('开始','Chơi ngay')
                          : short('未解锁','Khóa')}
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
