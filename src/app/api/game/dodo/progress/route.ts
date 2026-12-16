import { progress } from '../../progress/handler';

const handle = (request: Request) => progress(request, 'dodo');
export { handle as POST, handle as PUT };
