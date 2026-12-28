// Story content stays out of saves. A run stores only its step, decisions and mistakes.
export type Kind = 'story' | 'favor' | 'daily' | 'event' | 'secret';
export type Condition = 'rain' | 'snow' | 'night';
export type Scene = {
  at: string;
  task: string;
  line: string;
  answers: string[];
  item: string;
  mode: 'answer' | 'arrange' | 'choose';
  puzzle?: 'cats' | 'lock' | 'coffee';
  paths?: [Scene, Scene];
  endings?: [string, string];
};
export function sceneSeconds(scene: Scene) {
  if (scene.mode === 'arrange') return 20 + 4 * scene.answers.length;
  return scene.puzzle ? 30 : 20;
}

export type Adventure = {
  id: string;
  kind: Kind;
  title: string;
  person: string;
  intro: string;
  finish: string;
  scenes: Scene[];
  xp: number;
  yuan: number;
  level?: number;
  day?: number;
  after?: string;
  condition?: Condition;
  bond?: number;
  shift?: boolean;
};

export function ask(at: string, task: string, line: string, correct: string, other: string, last: string, item = ''): Scene {
  return { at, task, line, answers: [correct, other, last], item, mode: 'answer' };
}

export function arrange(at: string, task: string, line: string, sentence: string, item = ''): Scene {
  return { at, task, line, answers: sentence.split('/'), item, mode: 'arrange' };
}

// A route choice inserts one different playable scene. Both routes join the story again.
export function fork(at: string, line: string, a: [string, Scene, string], b: [string, Scene, string]): Scene {
  return { at, task: 'Bạn sẽ chọn cách nào?', line, answers: [a[0], b[0]], paths: [a[1], b[1]],
    endings: [a[2], b[2]], item: '', mode: 'choose' };
}

export function itinerary(job: Adventure, branch?: number) {
  return job.scenes.flatMap(s => s.paths && branch !== undefined ? [s, s.paths[branch]] : [s]);
}

export const kindNames = {
  story: 'Chuyện phố', favor: 'Hàng xóm', daily: 'Hôm nay', event: 'Bất ngờ', secret: 'Bí mật',
};
