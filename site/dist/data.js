(function(root){
const schema = `
PRAGMA foreign_keys = ON;
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT NOT NULL, email TEXT);
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, price_cents INTEGER NOT NULL CHECK(price_cents >= 0), stock INTEGER NOT NULL CHECK(stock >= 0));
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id), order_date TEXT NOT NULL, status TEXT NOT NULL CHECK(status IN ('paid','pending','cancelled')));
CREATE TABLE order_items (id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES orders(id), product_id INTEGER NOT NULL REFERENCES products(id), quantity INTEGER NOT NULL CHECK(quantity > 0), unit_price_cents INTEGER NOT NULL CHECK(unit_price_cents >= 0));
CREATE TABLE support_tickets (id INTEGER PRIMARY KEY, customer_id INTEGER NOT NULL REFERENCES customers(id), priority TEXT NOT NULL, resolved INTEGER NOT NULL CHECK(resolved IN (0,1)));
`;
function seed(variant=0){
const v=variant;
return schema+`
INSERT INTO customers VALUES (1,'Ava Chen','Dallas','ava@example.test'),(2,'Noah Brooks','Austin','noah@example.test'),(3,'Mia Patel','Dallas',NULL),(4,'Liam Rivera','Seattle','liam@example.test'),(5,'Zoe Kim','Austin',NULL),(6,'Eli James','Denver','eli@example.test');
INSERT INTO products VALUES (1,'Desk lamp','Home',${4000+v*200},${12+v}),(2,'Notebook','Office',800,30),(3,'Coffee mug','Home',1200,${0+v}),(4,'Wireless mouse','Tech',${2500+v*300},18),(5,'Desk','Home',12500,4),(6,'Keyboard','Tech',7500,8),(7,'Pen set','Office',600,40),(8,'Monitor','Tech',${20000+v*500},5);
INSERT INTO orders VALUES (101,1,'2026-01-03','paid'),(102,2,'2026-01-05','paid'),(103,1,'2026-01-07','pending'),(104,3,'2026-01-10','paid'),(105,4,'2026-01-12','cancelled'),(106,2,'2026-02-02','paid'),(107,5,'2026-02-05','paid'),(108,NULL,'2026-02-09','paid'),(109,1,'2026-02-12','paid'),(110,4,'2026-02-15','pending');
INSERT INTO order_items VALUES (1,101,1,1,4000),(2,101,3,2,1200),(3,102,4,1,2500),(4,102,2,3,800),(5,103,5,1,12500),(6,104,6,1,7500),(7,104,7,2,600),(8,105,8,1,20000),(9,106,8,1,20000),(10,106,4,1,2500),(11,107,2,2,800),(12,108,3,1,1200),(13,109,1,2,4000),(14,109,7,1,600),(15,110,6,1,7500);
INSERT INTO support_tickets VALUES (1,1,'high',0),(2,2,'low',1),(3,3,'high',1),(4,1,'medium',0);
`+(v?`INSERT INTO customers VALUES(7,'Sam Lee','Dallas',NULL); INSERT INTO products VALUES(9,'Cable','Tech',${1000*v},${v}); INSERT INTO orders VALUES(111,7,'2026-02-20','paid'); INSERT INTO order_items VALUES(16,111,9,${v+1},${1000*v}); UPDATE products SET category='Office' WHERE id=3; UPDATE customers SET city='Denver' WHERE id=2;`:'');
}
const tables=[
{name:'customers',grain:'One row per customer.',columns:[['id','INTEGER · primary key'],['name','TEXT'],['city','TEXT'],['email','TEXT · may be NULL']]},
{name:'products',grain:'One row per product. Prices are integer US cents.',columns:[['id','INTEGER · primary key'],['name','TEXT'],['category','TEXT'],['price_cents','INTEGER'],['stock','INTEGER']]},
{name:'orders',grain:'One row per order. Guest orders have a NULL customer_id.',columns:[['id','INTEGER · primary key'],['customer_id','INTEGER · customers.id'],['order_date','TEXT · YYYY-MM-DD'],['status','TEXT · paid / pending / cancelled']]},
{name:'order_items',grain:'One row per order line. Use the sale-time unit price, not today’s product price.',columns:[['id','INTEGER · primary key'],['order_id','INTEGER · orders.id'],['product_id','INTEGER · products.id'],['quantity','INTEGER'],['unit_price_cents','INTEGER']]},
{name:'support_tickets',grain:'One row per support ticket. resolved: 0 means open, 1 means closed.',columns:[['id','INTEGER · primary key'],['customer_id','INTEGER · customers.id'],['priority','TEXT'],['resolved','INTEGER · 0 / 1']]}
];
const api={seed,tables}; if(typeof module!=='undefined')module.exports=api; else root.StudioData=api;
})(typeof self!=='undefined'?self:globalThis);
