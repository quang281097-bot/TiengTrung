import { progress } from './handler';

const handle = (request: Request) => progress(request, 'life');
export { handle as POST, handle as PUT };
