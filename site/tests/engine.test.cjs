const {test,before}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const init=require('../dist/vendor/sql-wasm.js');
const {seed}=require('../dist/data.js');
const {lessons,challenges,quizzes}=require('../dist/curriculum.js');
const engine=require('../dist/engine.js');
let SQL;
before(async()=>{SQL=await init({wasmBinary:fs.readFileSync(path.join(__dirname,'../dist/vendor/sql-wasm.wasm'))});});
function db(){const d=new SQL.Database();d.run(seed());return d;}
for(const item of [...lessons,...challenges]){
 test(item.id+': solution passes three datasets',()=>assert.equal(engine.check(SQL,seed,item,item.solution).pass,true));
 test(item.id+': incorrect answer does not pass',()=>assert.equal(engine.check(SQL,seed,item,"SELECT 'wrong' AS answer;").pass,false));
 if(lessons.includes(item))test(item.id+': example executes',()=>{const d=db();try{const r=engine.run(d,item.example,{write:item.write});assert.ok(r.results.length);}finally{d.close();}});
}
test('all field-guide examples execute',()=>{const source=fs.readFileSync(path.join(__dirname,'../dist/app.js'),'utf8');const definition=source.split('const references=')[1].split('\nfunction fieldGuide')[0].trim().replace(/;$/,'');const examples=vm.runInNewContext(definition);for(const [name,,query]of examples){const d=db();try{assert.ok(engine.run(d,query,{write:true}).results.length,name);}finally{d.close();}}});
test('alternate equivalent query accepted',()=>{assert.equal(engine.check(SQL,seed,lessons.find(l=>l.id==='where'),'SELECT p.name, p.price_cents FROM products p WHERE NOT(price_cents < 2500)').pass,true);});
test('hardcoded sample result fails changed data',()=>{const l=lessons.find(l=>l.id==='aggregates');const d=db();const r=engine.run(d,l.solution).results[0];d.close();const hard='SELECT '+r.values[0][0]+' AS total_stock, '+r.values[0][1]+' AS average_price_cents;';assert.equal(engine.check(SQL,seed,l,hard).pass,false);});
test('order matters only when requested',()=>{const a={columns:['x'],values:[[2],[1]]},b={columns:['x'],values:[[1],[2]]};assert.ok(engine.equalResult(a,b));assert.ok(!engine.equalResult(a,b,true));});
test('duplicates and NULL values must match',()=>{assert.ok(!engine.equalResult({columns:['x'],values:[[1],[1]]},{columns:['x'],values:[[1]]}));assert.ok(!engine.equalResult({columns:['x'],values:[[null]]},{columns:['x'],values:[[0]]}));});
test('exact column aliases required',()=>assert.ok(!engine.equalResult({columns:['a'],values:[[1]]},{columns:['b'],values:[[1]]})));
test('read-only lessons reject all writes and PRAGMA switches',()=>{for(const q of ['DELETE FROM products;','PRAGMA query_only=OFF; DELETE FROM products;','WITH x AS (SELECT 1) DELETE FROM support_tickets;','-- hi\nUPDATE products SET stock=0;']){const d=db();try{assert.throws(()=>engine.run(d,q));assert.equal(d.exec('SELECT COUNT(*) FROM products')[0].values[0][0],8);}finally{d.close();}}});
test('file and attachment operations rejected in sandbox',()=>{const d=db();try{assert.throws(()=>engine.run(d,"ATTACH DATABASE 'anything' AS x;",{write:true}));assert.throws(()=>engine.run(d,'PRAGMA foreign_keys=OFF;',{write:true}));}finally{d.close();}});
test('mutation grader rejects simulated output without change',()=>{const l=lessons.find(l=>l.id==='update');assert.equal(engine.check(SQL,seed,l,'SELECT id,name,stock+10 AS stock FROM products WHERE id=2;').pass,false);});
test('mutation grader rejects extra unintended changes',()=>{const l=lessons.find(l=>l.id==='update');assert.equal(engine.check(SQL,seed,l,'UPDATE products SET stock=stock+10; SELECT id,name,stock FROM products WHERE id=2;').pass,false);});
test('limits and empty queries',()=>{const d=db();try{assert.throws(()=>engine.run(d,''));assert.throws(()=>engine.run(d,'-- comments only'));assert.throws(()=>engine.run(d,'SELECT 1;'.repeat(21)));const r=engine.run(d,'WITH RECURSIVE n(x) AS (SELECT 1 UNION ALL SELECT x+1 FROM n WHERE x<600) SELECT * FROM n;').results[0];assert.equal(r.values.length,500);assert.equal(r.truncated,true);assert.equal(engine.equalResult(r,r),false);}finally{d.close();}});
test('SQL literals do not execute as markup',()=>{const d=db();try{const text='<img src=x onerror=alert(1)>';assert.equal(engine.run(d,"SELECT '"+text+"' AS value;").results[0].values[0][0],text);}finally{d.close();}});
test('CSV escaping and formula protection',()=>{const csv=engine.csv({columns:['name','amount'],values:[['=1+1',2],['comma,quote"',null]]});assert.ok(csv.includes('"\'=1+1"'));assert.ok(csv.includes('"comma,quote"""'));});
test('constraints, COMMIT and DROP work in sandbox',()=>{const d=db();try{assert.throws(()=>engine.run(d,"INSERT INTO products VALUES(99,'Bad','Tech',-1,2)",{write:true}));engine.run(d,"BEGIN; CREATE TABLE scratch(id INTEGER PRIMARY KEY,note TEXT); INSERT INTO scratch VALUES(1,'ok'); COMMIT;",{write:true});assert.equal(engine.run(d,'SELECT COUNT(*) AS n FROM scratch',{write:true}).results[0].values[0][0],1);engine.run(d,'DROP TABLE scratch',{write:true});assert.throws(()=>engine.run(d,'SELECT * FROM scratch'));}finally{d.close();}});
test('additional taught operators and functions',()=>{const d=db();try{const r=engine.run(d,"SELECT CAST(5 AS REAL)/2 AS divided, LOWER(TRIM(' SQL ')) AS cleaned, ABS(-7) AS positive, NULLIF(0,0) AS missing;").results[0].values[0];assert.deepEqual(r,[2.5,'sql',7,null]);assert.equal(engine.run(d,"SELECT name FROM products WHERE category NOT IN ('Tech') AND price_cents BETWEEN 600 AND 800;").results[0].values.length,2);}finally{d.close();}});
test('fixture reporting controls are correct',()=>{const d=db();try{assert.equal(d.exec('SELECT COUNT(*) FROM customers')[0].values[0][0],6);assert.equal(d.exec('SELECT COUNT(*) FROM order_items')[0].values[0][0],15);assert.equal(d.exec("SELECT SUM(i.quantity*i.unit_price_cents) FROM orders o JOIN order_items i ON o.id=i.order_id WHERE o.status='paid'")[0].values[0][0],53900);}finally{d.close();}});
test('all curriculum ids unique and quiz options valid',()=>{assert.equal(new Set([...lessons,...challenges].map(l=>l.id)).size,43);for(const q of quizzes){assert.ok(q[2]>=0&&q[2]<q[1].length);assert.ok(q[3].length>20);}});
