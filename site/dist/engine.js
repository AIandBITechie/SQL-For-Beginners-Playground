(function(root){
function leading(sql){return sql.replace(/^(\s|--[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)+/g,'').match(/^[A-Za-z]+/)?.[0].toUpperCase();}
function run(db,sql,{write=false,maxRows=500}={}){
 if(!sql.trim())throw Error('Write a SQL query first. Try SELECT * FROM products;');
 if(sql.length>15000)throw Error('Keep this learning query below 15,000 characters.');
 const results=[];let statements=0,changes=0;
 db.run('PRAGMA query_only = '+(write?'OFF':'ON'));
 for(const stmt of db.iterateStatements(sql)){
  if(++statements>20)throw Error('Run at most 20 statements at a time.');
  const token=leading(stmt.getSQL());
  const allowed=write?['SELECT','WITH','EXPLAIN','CREATE','INSERT','UPDATE','DELETE','ALTER','DROP','BEGIN','COMMIT','ROLLBACK','SAVEPOINT','RELEASE']:['SELECT','WITH','EXPLAIN'];
  if(!allowed.includes(token))throw Error(write?'This lab supports queries, table changes and transactions. PRAGMA, ATTACH and file operations are not available.':'This exercise is read-only. Use SELECT or WITH; try data changes in the sandbox or a data-change lesson.');
  const rows=[];let truncated=false;let columns=stmt.getColumnNames();
  while(stmt.step()){
   if(rows.length>=maxRows){truncated=true;break;}
   rows.push(stmt.get().map(v=>v instanceof Uint8Array?'[binary data]':typeof v==='string'&&v.length>4000?v.slice(0,4000)+'…':v));
  }
  columns=stmt.getColumnNames();
  if(columns.length)results.push({columns,values:rows,truncated});
  if(['INSERT','UPDATE','DELETE','WITH'].includes(token))changes+=db.getRowsModified();
 }
 if(!statements)throw Error('Only comments were found. Add a SQL statement.');
 return {results,changes,statements};
}
function equalResult(a,b,ordered=false){
 if(!a||!b||a.truncated||b.truncated||JSON.stringify(a.columns)!==JSON.stringify(b.columns))return false;
 const norm=rs=>rs.values.map(r=>JSON.stringify(r.map(v=>typeof v==='number'?Math.round(v*1e8)/1e8:v)));
 const x=norm(a),y=norm(b);if(!ordered){x.sort();y.sort();}return JSON.stringify(x)===JSON.stringify(y);
}
function snapshot(db){
 const objects=db.exec("SELECT type,name,tbl_name,sql FROM sqlite_master WHERE name NOT LIKE 'sqlite_%' ORDER BY type,name")[0]?.values||[];
 const data=objects.filter(x=>x[0]==='table').map(x=>{
  const q='"'+x[1].replace(/"/g,'""')+'"';
  const rows=db.exec('SELECT * FROM '+q)[0]?.values||[];
  const cols=db.exec('PRAGMA table_info('+q+')')[0]?.values||[];
  return [x[1],cols,rows.map(r=>JSON.stringify(r)).sort()];
 });
 // Tables compare their structure and values. Views and indexes also compare definitions.
 return JSON.stringify({data,extras:objects.filter(x=>x[0]!=='table').map(x=>x.map(v=>typeof v==='string'?v.replace(/\s+/g,' ').trim().toLowerCase():v))});
}
function check(SQL,seed,lesson,sql){
 for(let variant=0;variant<3;variant++){
  const actual=new SQL.Database(),expected=new SQL.Database();
  try{
   actual.run(seed(variant));expected.run(seed(variant));
   const a=run(actual,sql,{write:!!lesson.write}); const b=run(expected,lesson.solution,{write:!!lesson.write});
   if(!equalResult(a.results.at(-1),b.results.at(-1),!!lesson.ordered))return {pass:false,reason:variant?'Your query works on the sample but not on a changed dataset. Use the table values rather than hard-coded answers.':'Not quite yet. Check the requested columns (including aliases), values, duplicates and sorting. Compare with the target result.',variant};
   if(lesson.write && snapshot(actual)!==snapshot(expected))return {pass:false,reason:'The result looks right, but the table changes do not match the task. Check the data or schema you changed.',variant};
  }finally{actual.close();expected.close();}
 }
 return {pass:true,reason:'Correct on the sample and two changed datasets. You’ve earned this checkpoint.'};
}
function csv(result){
 const safe=v=>{let s=v===null?'':String(v);if(/^[=+@\-\t\r]/.test(s)&&typeof v!=='number')s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};
 return [result.columns,...result.values].map(r=>r.map(safe).join(',')).join('\r\n');
}
const api={run,check,equalResult,snapshot,csv};if(typeof module!=='undefined')module.exports=api;else root.StudioEngine=api;
})(typeof self!=='undefined'?self:globalThis);
