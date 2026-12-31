export default {async fetch(req){
 const path=new URL(req.url).pathname;
 const json=(data,status=200)=>Response.json(data,{status,headers:{'Access-Control-Allow-Origin':'*','Cache-Control':'no-store'}});
 if(!['GET','HEAD'].includes(req.method))return json({error:'Method not allowed'},405);
 if(path==='/'||path==='/health')return json({service:'percagent-api',ok:true,spot:'/v1/sol-usd'});
 if(path!=='/v1/sol-usd')return json({error:'Not found'},404);
 try{
 const r=await fetch('https://api.coinbase.com/v2/prices/SOL-USD/spot',{signal:AbortSignal.timeout(5000),cf:{cacheEverything:true,cacheTtlByStatus:{'200':5,'400-599':0}}});
 const {data}=await r.json();const price=Number(data.amount);
 if(r.ok&&data.base==='SOL'&&data.currency==='USD'&&Number.isFinite(price)&&price>0)return json({symbol:'SOL-USD',price,source:'Coinbase'});
 }catch{}
 return json({error:'Spot unavailable'},503);
}};
