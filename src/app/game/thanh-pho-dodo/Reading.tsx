'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { gamePinyin } from '../life/pronunciation';
import dictionary from './journeyChinese.json';
import s from './Reading.module.css';

const translations: Record<string,string> = dictionary;
export const journeyText = (vi: string) => translations[vi] ?? vi;

type Preferences = {pinyin:boolean; meaning:boolean};
const defaults:Preferences={pinyin:false,meaning:false};
const keys={pinyin:'dodo:pinyin',meaning:'dodo:meaning'};
const Reading=createContext({ ...defaults, change:(_name:keyof Preferences,_value:boolean)=>{} });

export function ReadingProvider({children}: {children: ReactNode}) {
  const [prefs,setPrefs]=useState(defaults);
  useEffect(()=>{
    function load() {
      try {
        setPrefs({pinyin:localStorage.getItem(keys.pinyin)==='1',meaning:localStorage.getItem(keys.meaning)==='1'});
      } catch { /* Keep the in-memory settings when storage is unavailable. */ }
    }
    function sync(event:StorageEvent) {
      if(event.key===null || event.key===keys.pinyin || event.key===keys.meaning) load();
    }
    load();
    window.addEventListener('storage',sync);
    return ()=>window.removeEventListener('storage',sync);
  },[]);
  function change(name:keyof Preferences,value:boolean) {
    setPrefs(prev=>({...prev,[name]:value}));
    try { localStorage.setItem(keys[name],value?'1':'0'); } catch { /* Session only. */ }
  }
  return <Reading.Provider value={{...prefs,change}}>{children}</Reading.Provider>;
}

export function ReadingSettings({className}:{className:string}) {
  const prefs=useContext(Reading);
  return <>
    {(['pinyin','meaning'] as const).map(name=>{
      const label=name==='pinyin'?'Pinyin':'Nghĩa tiếng Việt';
      return <button type="button" className={className} role="switch" key={name} aria-label={label}
        aria-checked={prefs[name]} onClick={()=>prefs.change(name,!prefs[name])}>
        {label} <b>{prefs[name]?'Bật':'Tắt'}</b>
      </button>;
    })}
  </>;
}

export function useReading() {
  const {pinyin,meaning}=useContext(Reading);
  // Tight map signs and controls have room for only one secondary line.
  const short = (zh: string, vi: string) => meaning ? vi : zh;
  function t(zh: string, vi: string, compact = false) {
    return <span className={s.term} data-compact={compact || undefined} lang="zh-CN">{zh}
      {pinyin && /\p{Script=Han}/u.test(zh) &&
        <span lang="zh-Latn">{zh.split(/([+−]?¥\d+|\d+[:/]\d+)/).map((part,i)=>i%2 ? part : gamePinyin(part)).join('')}</span>}
      {meaning && vi && zh !== vi && <span lang="vi">{vi}</span>}
    </span>;
  }
  return { pinyin, meaning, t, short };
}
