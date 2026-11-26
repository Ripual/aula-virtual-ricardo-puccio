import {next} from '@vercel/functions';
import {handleRequest} from './access-core.mjs';
export default async function proxy(request){
 return handleRequest(request,process.env,()=>next());
}
