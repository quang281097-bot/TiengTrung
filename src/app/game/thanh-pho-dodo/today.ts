import type { Game } from '../life/model';
import { farmCare, farmReady } from './farm';
import { postcard, stopName, trails, tripView } from './openCity';
import type { WorldTab } from './OpenCityPanel';
import type { SeasonPage } from './SeasonBoard';
import { sequels, waiting } from './letters';
import { calendar, festivals, fishing, fishNames, fitsToday, incident, jobIds, locals, places, seasons, ticket } from './seasons';

export type Idea = {
  id: string;
  title: string;
  note: string;
  icon?: number; // a cell of the item atlas
  face?: string; // or the resident who asks
  // A page of the board, reached by walking to `at` first. Otherwise a trip or the farm.
  page?: SeasonPage;
  at?: string;
  world?: WorldTab;
};

// Three things worth doing now. Whatever cannot wait comes first, then today's
// story. The rest takes turns from one day to the next.
export function ideas(g: Game): Idea[] {
  if (!fitsToday(g, 30)) return [{ id: 'home', icon: 18, title: 'Về nhà nghỉ', page: 'home', at: 'home',
    note: 'Khuya rồi. Ngủ một giấc để sang ngày mới.' }];
  const state = seasons(g);
  const cal = calendar(g.day);
  const event = incident(g);
  const urgent: Idea[] = [];

  const farm = g.dodoWorld?.farm?.theft ? ['Có trộm ở nông trại', 'Vào trại lần theo dấu vết']
    : farmCare(g).urgent ? ['Cứu nông trại', 'Có cây hoặc vật nuôi sắp mất']
    : farmReady(g) ? ['Thu hoạch ở nông trại', 'Đã đến lúc hái và gom hàng'] : undefined;
  if (farm) urgent.push({ id: 'farm', icon: 7, title: farm[0], note: farm[1] });

  const story: Idea[] = state.story < 3 ? [{ id: 'story', face: event.person, title: event.title, page: 'journal',
    note: state.story ? 'Đã tìm ' + state.story + '/2 dấu vết' : locals.find(p => p.id === event.person)?.name + ' cần bạn giúp' }] : [];
  const fish = fishing(g);
  const lake: Idea[] = fish.count < 4 ? [{ id: 'lake', icon: 12, title: 'Câu cá ở công viên', page: 'lake', at: 'park',
    note: 'Còn ' + (4 - fish.count) + ' lượt' + (fish.rare ? ' · Nước đang động' : '') }] : [];

  const party = cal.festival && state.medals[cal.index] !== g.day;
  const invited = state.story >= 3 && state.catches > 0;
  if (party) urgent.push({ id: 'festival', icon: 16, title: festivals[cal.index], page: 'festival',
    ...(invited ? { at: 'plaza', note: 'Hội đang mở ở quảng trường · +¥100' }
      : { note: 'Xong chuyện phố và câu một con cá để dự hội' }) });
  // Both open the way to the fair, so they stay in view until it is ready.
  if (party) urgent.push(...story, ...(state.catches ? [] : lake));
  const [next]=waiting(state.mail,g.day);
  if(next!==undefined){
    const letter=sequels[next];
    urgent.push({id:'letter',face:letter.person,title:letter.title.split('|')[1],page:'letter-'+next as SeasonPage,
      note:locals.find(p=>p.id===letter.person)?.name+' đã viết thư cho bạn'});
  }

  const trip = trails.map(id => tripView(g, id)).find(t => t.track.trip);
  if (trip) urgent.push({ id: 'trip', face: trip.host.key, title: trip.title, world: trip.id,
    note: 'Đang dở · Bước ' + (trip.run.step + 1) + '/' + trip.steps.length + ' ở ' + stopName(trip.steps[trip.run.step].at) });

  const guest = locals.findIndex((p, i) => p.birthday === cal.yearDay && state.gifts[i] !== g.day);
  const birthday: Idea[] = guest < 0 ? [] : [{ id: 'birthday', face: locals[guest].id, title: 'Sinh nhật ' + locals[guest].name,
    note: 'Tặng ' + fishNames[locals[guest].wish].toLowerCase() + ' · Hôm nay quà được gấp ba điểm', page: 'friends' }];

  const slot = state.review ? state.review - 1 : state.shifts.indexOf(Math.min(...state.shifts));
  const job = jobIds[slot];
  const jobs: Idea[] = state.shifts[slot] >= 3 ? [] : [{ id: 'job', icon: [0, 4, 8][slot], page: job, at: job,
    title: state.review ? 'Làm lại đơn còn nhầm' : 'Làm thêm · ' + places[job],
    note: (state.review ? places[job] + ' · ' : '') + 'Đơn ' + (state.shifts[slot] + 1) + '/3 · +¥' + ticket(g, job).price }];
  const mail: Idea[] = postcard(g).found ? [] : [{ id: 'postcard', icon: 17, title: 'Tìm bưu thiếp hôm nay', world: 'album',
    note: 'Nghe câu đố rồi tự tìm trên phố · +40 XP' }];
  const turns = [jobs, lake, mail];
  const rest = turns.map((_, i) => turns[(g.day - 1 + i) % turns.length]).flat();

  const chosen: Idea[] = [];
  for (const idea of [...urgent, ...story, ...birthday, ...rest])
    if (chosen.length < 3 && !chosen.some(item => item.id === idea.id)) chosen.push(idea);
  return chosen;
}
