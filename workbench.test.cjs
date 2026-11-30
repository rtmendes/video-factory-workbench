const {readFileSync}=require("node:fs");
const {runInNewContext}=require("node:vm");
const test=require("node:test"), assert=require("node:assert/strict");
const context={HTMLElement:class{},URL};runInNewContext(readFileSync(__dirname+"/dist/workbench.js","utf8")+"\nObject.assign(globalThis,{makeBatch,validate,prompt,srt,PRESETS,GROUPS});",context);
const {makeBatch,validate,prompt,srt,PRESETS,GROUPS}=context;
const brief={...PRESETS.faith,...GROUPS,count:18};
test("bounded, no duplicate keys, diverse formats, contiguous timing",()=>{const p=makeBatch(brief);assert.equal(p.batchSize,18);assert.equal(new Set(p.variants.map(v=>v.key)).size,18);assert.equal(new Set(p.variants.slice(0,6).map(v=>v.type)).size,6);for(const v of p.variants){assert.equal(v.shots.at(-1).end,v.seconds);assert.equal(v.shots[0].start,0);for(let i=1;i<v.shots.length;i++)assert.equal(v.shots[i].start,v.shots[i-1].end)}});
test("minimum fields and HTTPS URL validation",()=>{assert.ok(validate({}).length>10);assert.ok(validate({...brief,destination:"javascript:alert(1)"}).length);assert.ok(validate({...brief,ready:true}).length)});
test("destination withheld until checked; different engagement goals",()=>{const d={...brief,types:["Paid ad"],styles:["Cinematic product"],scenarios:["Discover the problem"],engagement:["Visit verified offer","Comment on a decision"],count:2,destination:"https://example.com/offer"};const p=makeBatch(d);assert.match(p.variants[0].shots.at(-1).voiceover,/review the example/i);assert.match(p.variants[1].shots.at(-1).voiceover,/tell us why/i);assert.match(makeBatch({...d,destinationChecked:true}).variants[0].shots.at(-1).firstFrame,/https:\/\/example.com/)});
test("immutable no-spend policy, provider handoff and caption export",()=>{const p=makeBatch(brief),v=p.variants[0];assert.equal(p.policy.maxSpendUsd,0);assert.equal(p.policy.autoSubmit,false);assert.match(prompt(p,v,"reap"),/existing rough cut/);assert.match(prompt(p,v,"OpenArt"),/contact sheet/);assert.match(srt(v),/00:00:00,000 --> /)});

const {canonicalPlacements}=require("./dist/merged.js");
test("legacy singleton placement migrates, blank stays internal",()=>{
 assert.deepEqual(canonicalPlacements({placement:"YouTube landscape"}),["YouTube landscape"]);
 assert.deepEqual(canonicalPlacements({placement:"Unspecified / internal"}),[]);
 assert.deepEqual(canonicalPlacements(undefined),[]);
});
test("multiple placements survive packet and worker prompt export",()=>{
 const placements=canonicalPlacements({placements:["Instagram Reels","TikTok","YouTube landscape","TikTok","made up"],placement:"Course player"});
 assert.deepEqual(placements,["Instagram Reels","TikTok","YouTube landscape"]);
 const p=makeBatch({...brief,workflow:{lane:"offer",placement:placements[0],placements}});
 const saved=JSON.parse(JSON.stringify(p));
 assert.deepEqual(canonicalPlacements(saved.workflow),placements);
 const handoff=prompt(p,p.variants[0],"Claude / IDE");
 for(const placement of placements)assert.ok(handoff.includes(placement));
 assert.equal(p.policy.autoSubmit,false);
});

test("catalog thumbnail is pinned to the exact known product and variant",()=>{
 const show=id=>makeBatch({...brief,id}).offer.productImage;
 assert.match(show("shopify:7768438931552:43014714720352"),/^https:\/\/cdn\.shopify\.com\//);
 assert.equal(show("7768438931552"),show("gid://shopify/Product/7768438931552"));
 assert.equal(show("shopify:7768438931552:43014714720353"),undefined);
 assert.equal(show("7768438931553"),undefined);
 assert.equal(show(brief.id),undefined);
 assert.equal(makeBatch({...brief,productImage:"https://example.com/not-allowed"}).offer.productImage,undefined);
});
