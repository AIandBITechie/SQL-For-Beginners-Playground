importScripts('vendor/sql-wasm.js','data.js','engine.js');
let SQL, sandbox;
const ready=initSqlJs({locateFile:f=>'vendor/'+f}).then(s=>{SQL=s;const db=new s.Database();const version=db.exec('SELECT sqlite_version()')[0].values[0][0];db.close();self.postMessage({type:'ready',version});});
self.onmessage=async({data:m})=>{
 try{
  await ready;
  if(m.type==='reset'){sandbox?.close();sandbox=null;self.postMessage({id:m.id,reset:true});return;}
  if(m.type==='check'){self.postMessage({id:m.id,...StudioEngine.check(SQL,StudioData.seed,m.lesson,m.sql)});return;}
  let db;
  if(m.mode==='sandbox'){if(!sandbox){sandbox=new SQL.Database();sandbox.run(StudioData.seed());} db=sandbox;}
  else{db=new SQL.Database();db.run(StudioData.seed());}
  try{const result=StudioEngine.run(db,m.sql,{write:m.mode==='sandbox'||m.write});self.postMessage({id:m.id,...result});}
  finally{if(m.mode!=='sandbox')db.close();}
 }catch(e){self.postMessage({id:m.id,error:e.message});}
};
