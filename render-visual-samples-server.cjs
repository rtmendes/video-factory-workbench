const http=require("node:http"),fs=require("node:fs"),path=require("node:path");
http.createServer((req,res)=>{
 const key=req.url?.match(/^\/media\/(reveal|lesson|social)\.webm$/)?.[1];
 if(req.method==="POST"&&key){let chunks=[],n=0;req.on("data",c=>{if((n+=c.length)>2000000){req.destroy();return}chunks.push(c)});req.on("end",()=>{const b=Buffer.concat(chunks);if(b.length<1000||b.readUInt32BE(0)!==0x1a45dfa3){res.writeHead(400);return res.end("bad WebM")}fs.writeFileSync(path.join("dist/media",key+".webm"),b);res.end(String(b.length));});return}
 if(req.method!=="GET"){res.writeHead(405);return res.end()}
 const p=req.url==="/render"?["render-visual-samples.html","text/html"]:req.url==="/" ? ["dist/index.html","text/html"]: /^\/((visual|merged)\.(css|js)|workbench\.js|faceless-snapshot\.json|media\/[a-z]+\.(jpg|webm))$/.test(req.url)?["dist"+req.url,req.url.endsWith(".css")?"text/css":req.url.endsWith(".json")?"application/json":req.url.endsWith(".jpg")?"image/jpeg":req.url.endsWith(".webm")?"video/webm":"text/javascript"]:null;
 if(!p||!fs.existsSync(p[0])){res.writeHead(404);return res.end()}
 res.setHeader("Content-Type",p[1]);fs.createReadStream(p[0]).pipe(res);
}).listen(29747,"127.0.0.1",()=>console.log("http://127.0.0.1:29747/render"));


