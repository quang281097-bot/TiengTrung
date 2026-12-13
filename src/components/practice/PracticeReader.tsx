'use client';

import Image from 'next/image';
import { useState } from 'react';

import type { ReadingItem } from '../../lib/readingsRepo';
import { useChineseSpeech } from '../../lib/useChineseSpeech';
import Icon from '../ui/Icon';
import SpeakButton from './SpeakButton';
import Toggle from './Toggle';
import VoiceNotice from './VoiceNotice';

const HSK_TABS = [1, 2, 3, 4, 5, 6];

export default function PracticeReader({ readings }: { readings: ReadingItem[] }) {
	const speech = useChineseSpeech();
	const [selectedHsk, setSelectedHsk] = useState(1);
	const [activeReadingId, setActiveReadingId] = useState<number | null>(readings[0]?.id ?? null);
	const [showPinyin, setShowPinyin] = useState(true);
	const [showMeaning, setShowMeaning] = useState(true);
	const [fontSize, setFontSize] = useState<'normal' | 'large'>('normal');

	const filteredReadings = readings.filter((reading) => reading.hskLevel === selectedHsk);
	const currentReading = filteredReadings.find((reading) => reading.id === activeReadingId) ?? filteredReadings[0] ?? null;
	const sentences = currentReading
		? currentReading.passageZh.split('\n').filter(Boolean).map((zh, index) => ({
				zh: zh.trim(),
				pinyin: (currentReading.pinyin || '').split('\n')[index]?.trim() ?? '',
				meaning: (currentReading.translationVi || '').split('\n')[index]?.trim() ?? '',
			}))
		: [];

	function selectLevel(level: number) {
		speech.stop();
		setSelectedHsk(level);
		setActiveReadingId(readings.find((reading) => reading.hskLevel === level)?.id ?? null);
	}

	return (
		<div className="lx-practice-container">
			<nav className="lx-hsk-tabs" aria-label="Chọn cấp độ HSK">
				{HSK_TABS.map((level) => {
					const active = selectedHsk === level;
					const count = readings.filter((reading) => reading.hskLevel === level).length;
					return (
						<button
							key={level}
							type="button"
							className={`lx-hsk-tab-btn${active ? ' is-active' : ''}`}
							aria-pressed={active}
							onClick={() => selectLevel(level)}
						>
							<span className="lx-hsk-tab-title">HSK {level}</span>
							<span className="lx-hsk-tab-count">{count} bài</span>
						</button>
					);
				})}
			</nav>

			<div className="lx-row lx-row-practice">
				<div className="lx-stack">
					{currentReading ? (
						<article className="lx-card lx-stage">
							<header className="lx-stage-head">
								<p className="lx-stage-kicker">HSK {currentReading.hskLevel} · {currentReading.estMinutes} PHÚT ĐỌC</p>
								<h2 className="lx-stage-title">
									{currentReading.title}
									{currentReading.titleZh && <span className="lx-title-hanzi" lang="zh-CN">{currentReading.titleZh}</span>}
								</h2>
								<p className="lx-stage-intro">Đọc chữ Hán, nghe phát âm và đối chiếu pinyin cùng bản dịch.</p>
							</header>

							{currentReading.imageUrl && (
								<figure className="lx-reading-illustration">
									<Image
										src={currentReading.imageUrl}
										alt={`Minh họa: ${currentReading.title}`}
										width={1200}
										height={720}
										sizes="(max-width: 900px) 100vw, 680px"
									/>
								</figure>
							)}

							<VoiceNotice speech={speech} />

							<div className="lx-stage-tools">
								<button
									type="button"
									className="lx-button"
									style={{ background: 'var(--lx-forest)' }}
									onClick={() => speech.activeKey === `passage:${currentReading.id}`
										? speech.stop()
										: speech.speak(currentReading.passageZh, { key: `passage:${currentReading.id}`, rate: 0.85 })}
								>
									<Icon name={speech.activeKey === `passage:${currentReading.id}` ? 'stop' : 'volume'} size={16} />
									{speech.activeKey === `passage:${currentReading.id}` ? 'Dừng đọc' : 'Đọc toàn bộ bài'}
								</button>
								<div className="lx-toggles">
									<Toggle pressed={showPinyin} onChange={setShowPinyin}>Pinyin</Toggle>
									<Toggle pressed={showMeaning} onChange={setShowMeaning}>Bản dịch</Toggle>
									<button
										type="button"
										className="lx-toggle"
										aria-pressed={fontSize === 'large'}
										onClick={() => setFontSize((size) => size === 'normal' ? 'large' : 'normal')}
									>
										<span className="lx-toggle-dot" aria-hidden="true" />
										Cỡ chữ lớn
									</button>
								</div>
							</div>

							<ol className="lx-reading-lines">
								{sentences.map((line, index) => (
									<li className="lx-reading-line" key={`${currentReading.id}-${index}`}>
										<div className="lx-reading-text-wrap">
											<p className={`lx-reading-zh${fontSize === 'large' ? ' is-large' : ''}`} lang="zh-CN">{line.zh}</p>
											{showPinyin && line.pinyin && <p className="lx-pinyin lx-reading-pinyin">{line.pinyin}</p>}
											{showMeaning && line.meaning && <p className="lx-meaning lx-reading-vi">{line.meaning}</p>}
										</div>
										<SpeakButton speech={speech} text={line.zh} speakKey={`line:${currentReading.id}:${index}`} rate={0.85} label="Nghe câu này" small />
									</li>
								))}
							</ol>

							{!!currentReading.importantVocabulary?.length && (
								<section className="lx-reading-vocabulary" aria-labelledby="reading-vocabulary-title">
									<header className="lx-reading-vocabulary-heading">
										<div>
											<p className="lx-stage-kicker">ÔN TỪ TRONG BÀI</p>
											<h3 id="reading-vocabulary-title">Từ vựng quan trọng</h3>
										</div>
										<span>{currentReading.importantVocabulary.length} từ</span>
									</header>
									<ul className="lx-reading-vocabulary-list">
										{currentReading.importantVocabulary.map((item, index) => (
											<li key={`${item.hanzi}-${index}`}>
												<div className="lx-reading-vocabulary-copy">
													<strong lang="zh-CN">{item.hanzi}</strong>
													<span className="lx-pinyin">{item.pinyin}</span>
													<span className="lx-meaning">{item.meaningVi}</span>
												</div>
												<SpeakButton speech={speech} text={item.hanzi} speakKey={`vocab:${currentReading.id}:${index}`} rate={0.85} label={`Nghe từ ${item.hanzi}`} small />
											</li>
										))}
									</ul>
								</section>
							)}

							<footer className="lx-stage-foot">
								<span className="lx-card-meta">Đọc thành tiếng rồi nghe lại từng câu và từ mới.</span>
								<button
									type="button"
									className="lx-button lx-button-ghost"
									disabled={filteredReadings.findIndex((reading) => reading.id === currentReading.id) >= filteredReadings.length - 1}
									onClick={() => {
										const index = filteredReadings.findIndex((reading) => reading.id === currentReading.id);
										const nextReading = filteredReadings[index + 1];
										if (nextReading) {
											speech.stop();
											setActiveReadingId(nextReading.id);
										}
									}}
								>
									Bài tiếp theo <Icon name="arrow-right" size={15} />
								</button>
							</footer>
						</article>
					) : (
						<article className="lx-card lx-stage"><p className="lx-card-meta">Chưa có bài đọc ở cấp độ HSK {selectedHsk}.</p></article>
					)}
				</div>

				<aside className="lx-stack">
					<section className="lx-card lx-side-card">
						<div className="lx-card-head">
							<h2 className="lx-card-title">Danh sách bài đọc HSK {selectedHsk}</h2>
							<span className="lx-card-meta">{filteredReadings.length} bài</span>
						</div>
						<ul className="lx-playlist">
							{filteredReadings.map((reading, index) => {
								const isSelected = reading.id === currentReading?.id;
								return (
									<li key={reading.id}>
										<button
											type="button"
											className={`lx-playlist-item${isSelected ? ' is-current' : ''}`}
											aria-current={isSelected ? 'true' : undefined}
											onClick={() => {
												speech.stop();
												setActiveReadingId(reading.id);
											}}
										>
											<span className="lx-playlist-art" lang="zh-CN">{reading.titleZh?.slice(0, 2) || `B${index + 1}`}</span>
											<span className="lx-playlist-copy">
												<strong>{reading.title}</strong>
												<small>{reading.estMinutes} phút · {reading.passageZh.length} chữ Hán</small>
											</span>
											<Icon name={isSelected ? 'book' : 'chevron-right'} size={16} />
										</button>
									</li>
								);
							})}
						</ul>
					</section>
				</aside>
			</div>
		</div>
	);
}
