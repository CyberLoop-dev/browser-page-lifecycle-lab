const http=require("node:http"),fs=require("node:fs"),path=require("node:path");
const root=path.join(__dirname,"public"),types={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".svg":"image/svg+xml"};
http.createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname),relative=pathname==="/"?"index.html":pathname.replace(/^\/+/,""),target=path.resolve(root,relative);
 if(!target.startsWith(root+path.sep)&&target!==path.join(root,"index.html")){res.writeHead(403);return res.end("Forbidden");}
 fs.readFile(target,(err,data)=>{if(err){res.writeHead(404);return res.end("Not found");}res.writeHead(200,{"Content-Type":types[path.extname(target)]||"application/octet-stream","Cache-Control":"no-store"});res.end(data);});
}).listen(Number(process.env.PORT||4175),"127.0.0.1",()=>console.log("Page Lifecycle Lab: http://127.0.0.1:"+(process.env.PORT||4175)));
