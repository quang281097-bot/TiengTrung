import { gameMusic, rate } from './gameMusic';

const samples = gameMusic();
postMessage({ samples, rate }, { transfer: [samples.buffer] });
