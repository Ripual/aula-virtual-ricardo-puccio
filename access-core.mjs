import {createHmac, timingSafeEqual} from 'node:crypto';

const COOKIE_NAME='av_curso';
const MAX_AGE=7*24*3600;
const NO_CACHE={'Cache-Control':'no-store, max-age=0','X-Content-Type-Options':'nosniff'};
const COURSES={bancaria:{env:'BANK_PASSWORD',path:'/sesion-'},tesoreria:{env:'TREASURY_PASSWORD',path:'/tesoreria/'}};
function comparison(a,b){
 const aa=Buffer.from(createHmac('sha256','password-compare').update(a).digest());
 const bb=Buffer.from(createHmac('sha256','password-compare').update(b).digest());
 return timingSafeEqual(aa,bb);
}
function sign(value,key){return createHmac('sha256',key).update(value).digest('base64url')}
function getSession(request,secret,now){
 if(!secret)return null;
 const cookie=(request.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE_NAME+'='));
 if(!cookie)return null;
 const val=cookie.slice(COOKIE_NAME.length+1), parts=val.split('.');
 if(parts.length!==3)return null;
 const [name,expiry,mac]=parts;
 if(!COURSES[name] || !/^\d{10,13}$/.test(expiry))return null;
 const expected=sign(name+'.'+expiry,secret);
 if(!comparison(mac,expected))return null;
 if(Number(expiry)<=now||Number(expiry)>now+MAX_AGE+5)return null;
 return name;
}
function authCookie(course,secret,now,secure=true){
 const exp=now+MAX_AGE;const val=course+'.'+exp+'.'+sign(course+'.'+exp,secret);
 return `${COOKIE_NAME}=${val}; HttpOnly; Path=/; SameSite=Lax; Max-Age=${MAX_AGE}${secure?'; Secure':''}`;
}
function json(data,status=200,extra={}){return new Response(JSON.stringify(data),{status,headers:{...NO_CACHE,'Content-Type':'application/json; charset=utf-8',...extra}})}
function redirect(url){return new Response(null,{status:303,headers:{...NO_CACHE,Location:url}})}
export async function handleRequest(request,env,passThrough,now=Math.floor(Date.now()/1000)){
 const url=new URL(request.url);const path=url.pathname.replace(/\/+$/, '')||'/';
 const secret=env.SESSION_SIGNING_KEY||'';
 if(path==='/api/estado-acceso')return json({curso:getSession(request,secret,now)});
 if(path==='/api/salir'){
  if(request.method!=='POST')return json({ok:false},405);
  if(request.headers.get('origin')!==url.origin)return json({ok:false},403);
  return json({ok:true},200,{'Set-Cookie':`${COOKIE_NAME}=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0; Secure`});
 }
 if(path==='/api/acceso'){
  if(request.method!=='POST')return json({ok:false,message:'Método no permitido.'},405);
  if(request.headers.get('origin')!==url.origin)return json({ok:false,message:'Solicitud no autorizada.'},403);
  if(!secret||secret.length<32)return json({ok:false,message:'Acceso temporalmente no disponible.'},503);
  let body;try{body=await request.json()}catch{return json({ok:false,message:'Solicitud incorrecta.'},400)}
  const course=body?.curso, pw=body?.clave;
  if(typeof course!=='string'||typeof pw!=='string'||!COURSES[course]||pw.length>80)return json({ok:false,message:'Solicitud incorrecta.'},400);
  const expected=env[COURSES[course].env];
  if(typeof expected!=='string'||expected.length<8)return json({ok:false,message:'Acceso temporalmente no disponible.'},503);
  if(!comparison(pw,expected))return json({ok:false,message:'La clave no corresponde a este curso.'},401);
  return json({ok:true,curso:course},200,{'Set-Cookie':authCookie(course,secret,now,url.protocol==='https:')});
 }
 const isTreasury=path==='/tesoreria'||path.startsWith('/tesoreria/');
 const isBank=/^\/sesion-[1-5](?:\/|$)/.test(path);
 if(!isTreasury&&!isBank)return passThrough();
 const course=isTreasury?'tesoreria':'bancaria';
 if(getSession(request,secret,now)===course)return passThrough();
 const dest=path;const login=new URL('/',url.origin);login.searchParams.set('acceso',course);login.searchParams.set('dest',dest);
 return redirect(login.toString());
}
