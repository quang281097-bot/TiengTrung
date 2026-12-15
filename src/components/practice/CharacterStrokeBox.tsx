'use client';

import { useEffect, useState } from 'react';
import type { Hsk1CharacterBreakdown } from '../../data/hsk1Lesson1Data';
import type { ChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
import SpeakButton from './SpeakButton';

type HanziStrokeJson = {
  strokes: string[];
  medians?: number[][][];
};

const strokeCache = new Map<string, HanziStrokeJson>();

/** Tự động suy luận tên nét viết tiếng Việt chuẩn từ tọa độ median (hanzi-writer-data) khi cần đồng bộ chính xác 1-1 */
function inferVietnameseStrokeName(median: number[][] | undefined, index: number): string {
  const num = index + 1;
  if (!median || median.length < 2) return `${num}. Nét ${num}`;
  const [x0, y0] = median[0];
  const [xn, yn] = median[median.length - 1];
  const dx = xn - x0;
  const dy = yn - y0; // y trong hanzi-writer-data hướng lên trên
  const totalDist = Math.hypot(dx, dy);

  if (totalDist < 145) return `${num}. Chấm (丶)`;

  if (median.length >= 3) {
    let maxTurn = 0;
    for (let i = 1; i < median.length - 1; i++) {
      const vx1 = median[i][0] - median[i - 1][0];
      const vy1 = median[i][1] - median[i - 1][1];
      const vx2 = median[i + 1][0] - median[i][0];
      const vy2 = median[i + 1][1] - median[i][1];
      const l1 = Math.hypot(vx1, vy1);
      const l2 = Math.hypot(vx2, vy2);
      if (l1 > 20 && l2 > 20) {
        const cos = (vx1 * vx2 + vy1 * vy2) / (l1 * l2);
        const angle = Math.acos(Math.max(-1, Math.min(1, cos)));
        if (angle > maxTurn) maxTurn = angle;
      }
    }
    if (maxTurn > 1.05) {
      const dx1 = median[1][0] - median[0][0];
      const dy1 = median[1][1] - median[0][1];
      const lastDx = median[median.length - 1][0] - median[median.length - 2][0];
      const lastDy = median[median.length - 1][1] - median[median.length - 2][1];
      if (dx1 > Math.abs(dy1) * 0.8) {
        if (lastDx > 25 && lastDy > 20) return `${num}. Ngang gập hất (㇊)`;
        if (lastDx < -20 && lastDy > 15) return `${num}. Ngang gập móc (𠃌)`;
        return `${num}. Ngang gập (𠃍)`;
      }
      if (dy1 < -Math.abs(dx1) * 0.8) {
        if (lastDx > 30 && lastDy > 15) return `${num}. Sổ hất (𠄌)`;
        if (lastDx > 35 && Math.abs(lastDy) <= 25) return `${num}. Sổ gập (∟)`;
        if (lastDx < -20 && lastDy > 15) return `${num}. Sổ móc (亅)`;
      }
      return `${num}. Nét gập / móc (𠃍)`;
    }
  }

  if (dx > 0 && Math.abs(dy) < dx * 0.35) return `${num}. Ngang (一)`;
  if (dy < 0 && Math.abs(dx) < Math.abs(dy) * 0.32) return `${num}. Sổ (丨)`;
  if (dx > 40 && dy > 35) return `${num}. Hất (㇀)`;
  if (dx < -35 && dy < -35) return `${num}. Phẩy (丿)`;
  if (dx > 45 && dy < -45) return `${num}. Mác / Chấm dài (㇏)`;
  return `${num}. Nét ${num}`;
}

/** Ô Mễ (米字格) tương tác từng nét bút và tự động viết mẫu cho từng chữ Hán trong Slide Phân tích từ vựng */
export default function CharacterStrokeBox({
  detail,
  speech,
}: {
  detail: Hsk1CharacterBreakdown;
  speech: ChineseSpeech;
}) {
  const [strokeData, setStrokeData] = useState<HanziStrokeJson | null | undefined>(() =>
    strokeCache.get(detail.character),
  );
  const [retry, setRetry] = useState(0);
  const [activeStep, setActiveStep] = useState<number>(0); // Mặc định hiển thị ngay từ Nét số 1 màu đỏ
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setActiveStep(0);
    setIsAnimating(false);
    const cached = strokeCache.get(detail.character);
    setStrokeData(cached);
    if (cached) return;
    let cancelled = false;
    fetch(`https://cdn.jsdelivr.net/npm/hanzi-writer-data@2.0/${encodeURIComponent(detail.character)}.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json: HanziStrokeJson | null) => {
        if (cancelled) return;
        const valid = json && Array.isArray(json.strokes) && json.strokes.length ? json : null;
        if (valid) strokeCache.set(detail.character, valid);
        setStrokeData(valid);
      })
      .catch(() => {
        if (!cancelled) setStrokeData(null);
      });
    return () => {
      cancelled = true;
    };
  }, [detail.character, retry]);

  const strokes = strokeData?.strokes ?? null;

  useEffect(() => {
    if (!isAnimating || !strokes) return;
    const timer = window.setTimeout(() => {
      if (activeStep + 1 >= strokes.length) setIsAnimating(false);
      else setActiveStep(activeStep + 1);
    }, 520);
    return () => window.clearTimeout(timer);
  }, [isAnimating, activeStep, strokes]);

  const startAutoWrite = () => {
    if (!strokes || strokes.length === 0) return;
    setActiveStep(0);
    setIsAnimating(true);
  };

  const totalStrokes = strokes?.length ?? detail.strokes;
  const strokeLabels =
    strokes && strokes.length !== detail.strokeNamesVi.length
      ? strokes.map((_, idx) => inferVietnameseStrokeName(strokeData?.medians?.[idx], idx))
      : detail.strokeNamesVi;
  const activeMedian = activeStep >= 0 ? strokeData?.medians?.[activeStep] : undefined;
  const activeStartPt = activeMedian && activeMedian.length > 0 ? activeMedian[0] : null;
  const activeStrokeLabel = activeStep >= 0 ? strokeLabels[activeStep] : null;

  return (
    <article className="tb-char-analysis-card" aria-label={`Hướng dẫn viết chữ ${detail.character}`}>
      <div className="tb-char-analysis-top">
        <div className="tb-mizige-stage">
          <div className="tb-mizige-box">
            <svg
              viewBox="0 0 1024 1024"
              className="tb-mizige-svg"
              role="img"
              aria-label={`Ô tập viết chữ ${detail.character}`}
            >
              <rect x="0" y="0" width="1024" height="1024" fill="#fffdf9" stroke="#d93829" strokeWidth="24" />
              <g stroke="#f5a39b" strokeWidth="10" strokeDasharray="24,20">
                <line x1="512" y1="0" x2="512" y2="1024" />
                <line x1="0" y1="512" x2="1024" y2="512" />
                <line x1="0" y1="0" x2="1024" y2="1024" />
                <line x1="1024" y1="0" x2="0" y2="1024" />
              </g>

              {strokes && strokes.length > 0 ? (
                <g transform="translate(102, 820) scale(0.8, -0.8)">
                  {activeStep >= 0 &&
                    strokes.map((d, idx) => <path key={`bg-${idx}`} d={d} fill="#e5dfd5" />)}

                  {strokes.map((d, idx) => {
                    if (activeStep >= 0 && idx > activeStep) return null;
                    const isCurrentStroke = activeStep >= 0 && idx === activeStep;
                    return <path key={idx} d={d} fill={isCurrentStroke ? '#d92d20' : '#1e293b'} />;
                  })}

                  {activeStartPt && (
                    <circle
                      cx={activeStartPt[0]}
                      cy={activeStartPt[1]}
                      r="20"
                      fill="#fef08a"
                      stroke="#991b1b"
                      strokeWidth="8"
                    />
                  )}
                </g>
              ) : (
                <text
                  x="512"
                  y="545"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="720"
                  style={{ fontFamily: 'var(--font-hanzi)' }}
                  fill="#1e293b"
                >
                  {detail.character}
                </text>
              )}

              {strokes && activeStep >= 0 && (
                <text
                  x="54"
                  y="116"
                  fontSize="84"
                  fontWeight="700"
                  fill="#d92d20"
                  style={{ fontFamily: 'var(--dodo-font)' }}
                >
                  Nét {activeStep + 1}/{totalStrokes}
                </text>
              )}
            </svg>
          </div>

          {strokes && activeStrokeLabel && (
            <div className="tb-mizige-caption">
              Đang xem {activeStrokeLabel} {activeStartPt && <span>(● điểm đặt bút)</span>}
            </div>
          )}

          <div className="tb-mizige-controls">
            {!strokes ? (
              strokeData === null ? (
                <>
                  <small role="status">Chưa tải được nét chữ {detail.character}.</small>
                  <button
                    type="button"
                    className="tb-mini-btn"
                    onClick={() => setRetry((value) => value + 1)}
                  >
                    Thử lại
                  </button>
                </>
              ) : (
                <small role="status">Đang tải nét chữ…</small>
              )
            ) : (
              <>
                <button type="button" className="tb-mini-btn is-primary" onClick={startAutoWrite}>
                  <Icon name="play" size={13} />
                  Viết mẫu từng nét
                </button>
                <button
                  type="button"
                  className="tb-mini-btn"
                  onClick={() => {
                    setIsAnimating(false);
                    setActiveStep((prev) => (prev < 0 ? 0 : (prev + 1) % totalStrokes));
                  }}
                >
                  Nét tiếp ({activeStep < 0 ? '1' : ((activeStep + 1) % totalStrokes) + 1})
                </button>
                {activeStep >= 0 && (
                  <button
                    type="button"
                    className="tb-mini-btn"
                    onClick={() => {
                      setIsAnimating(false);
                      setActiveStep(-1);
                    }}
                  >
                    Hiện đủ chữ
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        <div className="tb-char-info-col">
          <div className="tb-char-title-bar">
            <div>
              <span className="tb-char-badge">Phân tích chữ Hán</span>
              <h4 className="tb-char-heading">
                <span lang="zh-CN" className="tb-char-big">
                  {detail.character}
                </span>
                <span className="tb-char-pinyin">{detail.pinyin}</span>
                <span className="tb-char-meaning">“{detail.meaningVi}”</span>
              </h4>
            </div>
            <SpeakButton
              speech={speech}
              text={detail.character}
              pinyin={detail.pinyin}
              label={`Nghe chữ ${detail.character}`}
            />
          </div>

          <div className="tb-char-meta-grid">
            <div className="tb-char-meta-box">
              <span className="tb-meta-label">Bộ thủ cấu thành</span>
              <strong className="tb-meta-val" lang="zh-CN">
                {detail.radical} · {detail.radicalNameVi}
              </strong>
              <small>{detail.radicalMeaningVi}</small>
            </div>
            <div className="tb-char-meta-box">
              <span className="tb-meta-label">Cấu tạo &amp; Chiết tự</span>
              <strong className="tb-meta-val" lang="zh-CN">
                {detail.components}
              </strong>
              <small>
                {detail.structureVi} · {totalStrokes} nét
              </small>
            </div>
          </div>

          <div className="tb-stroke-steps-box">
            <span className="tb-meta-label">
              Các nét theo thứ tự bút thuận (bấm vào từng nét để xem trên ô Mễ):
            </span>
            <div className="tb-stroke-pills">
              {strokeLabels.map((sName, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`tb-stroke-pill${strokes && activeStep === idx ? ' is-active' : ''}`}
                  disabled={!strokes}
                  aria-pressed={!!strokes && activeStep === idx}
                  onClick={() => {
                    setIsAnimating(false);
                    setActiveStep(idx);
                  }}
                >
                  {sName}
                </button>
              ))}
            </div>
            <p className="tb-writing-guide">
              <strong>Cách viết:</strong> {detail.writingOrderVi}
            </p>
          </div>

          <div className="tb-char-mnemonic">
            <Icon name="bulb" size={16} />
            <div>
              <strong>Mẹo nhớ chữ {detail.character}:</strong> {detail.memoryTipVi}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
