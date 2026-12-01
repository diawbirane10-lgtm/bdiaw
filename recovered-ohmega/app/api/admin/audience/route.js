import {list} from "@vercel/blob";
import {NextResponse} from "next/server";
import {ADMIN_COOKIE,verifySessionValue} from "../../../../lib/admin-auth";
import {historyConfigured} from "../../../../lib/visit-history.mjs";
import {periodStart,validZone} from "../../../../lib/visit-model.mjs";
import {AUDIENCE_PREFIX,parseAudiencePath,audienceLabel} from "../../../../lib/audience-model.mjs";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(request){
 const headers={"Cache-Control":"private, no-store","X-Robots-Tag":"noindex, nofollow"};
 if(!verifySessionValue(request.cookies.get(ADMIN_COOKIE)?.value))return NextResponse.json({ok:false},{status:401,headers});
 if(!historyConfigured())return NextResponse.json({ok:false},{status:503,headers});
 const p=new URL(request.url).searchParams,v=Number(p.get("days")??7),days=[0,1,7,30].includes(v)?v:7;
 const now=Date.now(),zone=validZone(p.get("tz")),since=periodStart(days,zone,now),today=periodStart(1,zone,now),hour=Math.floor(now/3600000)*3600000,counts=new Map(),hours=new Map();let total=0,cursor,scanned=0,complete=true;
 try{
  do{
   const result=await list({prefix:AUDIENCE_PREFIX,limit:1000,cursor});let older=false;
   for(const b of result.blobs){const e=parseAudiencePath(b.pathname);if(!e)continue;if(e.hour<since){older=true;continue;}total++;const row=counts.get(e.country)||{pageviews:0,today:0,currentHour:0,previousHour:0};row.pageviews++;if(e.hour>=today)row.today++;if(e.hour===hour)row.currentHour++;if(e.hour===hour-3600000)row.previousHour++;counts.set(e.country,row);if(e.hour>=hour-23*3600000)hours.set(e.hour,(hours.get(e.hour)||0)+1);}
   scanned+=result.blobs.length;cursor=!older&&result.hasMore?result.cursor:null;
   if(cursor&&scanned>=10000){complete=false;break;}
  }while(cursor);
  return NextResponse.json({ok:true,total,complete,scanned,generatedAt:new Date(now).toISOString(),since:new Date(since).toISOString(),countries:[...counts].map(([key,row])=>({key,name:audienceLabel(key),...row})).sort((a,b)=>b.pageviews-a.pageviews||a.name.localeCompare(b.name,"fr")),hourly:Array.from({length:24},(_,i)=>hour-(23-i)*3600000).filter(t=>t>=since).map(t=>({at:new Date(t).toISOString(),pageviews:hours.get(t)||0}))},{headers});
 }catch{console.warn("Basic audience summary read failed.");return NextResponse.json({ok:false},{status:503,headers});}
}
