"use strict";
(function(){
 const app=document.querySelector("video-workbench");
 const header=app.querySelector("header"),main=app.querySelector("main");
 if(!header||!main)return;
 header.className="vf-hero";
 header.innerHTML='<p class="kicker">PRIVATE MEDIA STUDIO</p><h1>See the video before you make it.</h1><p class="lede">Pick an offer. See how its story changes across ads, social shorts and lessons. Build an editable shot plan your media agents can use.</p><div class="controls"><button class="primary" data-jump="vf-brief">Build a batch</button><button data-jump="vf-samples">See sample videos</button><a href="'+SOP+'" target="_blank" rel="noopener">Original editing SOP</a></div><p class="vf-minor" style="margin-top:.75rem">Private drafting and example playback. No provider calls, uploads or spend.</p>';
 const names=[
 ["cinematic","Cinematic product","Close-ups and a deliberate reveal."],["presenter","Minimal talking-head","Voice first. One visual emphasis."],["screen","Screen walkthrough","Show the actual task and result."],["motion","Motion graphics","Explain one idea with movement."],["founder","Founder-led","Demonstrate from the maker’s perspective."],["editorial","Faceless editorial","Use objects, hands and narration."]
 ];
 const steps=[["Brief","Buyer, offer, outcome and proof","vf-brief"],["Direct","Format, scenario, style and response","vf-directions"],["Script","Timed narration and editable shots","vf-queue"],["Hand off","Tool-specific instructions and captions","vf-queue"],["Review","Play examples and check the real render","vf-samples"]];
 const samples=[
 {key:"reveal",poster:"cinematic",type:"20s ad direction",ratio:"9:16 concept",name:"The gift reveal",copy:"Lead with the emotion, show the card, then reveal the gift. The imagery is illustrative, not approved product photography.",preset:"gift"},
 {key:"lesson",poster:"screen",type:"Course direction",ratio:"16:9 concept",name:"The first win",copy:"Show one action and the result it produces. This sample illustrates pacing; the final version must use a real capture.",preset:"faith"},
 {key:"social",poster:"editorial",type:"Social-short direction",ratio:"9:16 concept",name:"A save-worthy tip",copy:"Give a quick, useful decision rule first. End with a reason to save it instead of making a sales claim.",preset:"gift"}
 ];
 const pane=app.querySelector("#brief").closest("section");pane.id="vf-brief";pane.classList.add("vf-jump");
 const direction=[...app.querySelectorAll("#brief p")].find(p=>p.textContent.includes("CREATIVE DIRECTION"));direction.id="vf-directions";direction.classList.add("vf-jump");
 const queue=app.querySelector("#resultDesc").closest("section");queue.id="vf-queue";queue.classList.add("vf-jump");
 const visual=document.createElement("div");visual.className="vf-top";
 visual.innerHTML='<section class="pane" aria-label="Visual workflow map"><div class="vf-banner"><div><p class="kicker">FROM IDEA TO EDIT</p><h2>Five steps, one offer</h2></div><p class="muted">Tap a step to jump there.</p></div><div class="vf-flow">'+steps.map(([a,b,c])=>'<button data-jump="'+c+'"><strong>'+a+'</strong><span>'+b+'</span></button>').join("")+'</div></section><section class="pane"><div class="vf-banner"><div><p class="kicker">DIRECTOR’S LOOKBOOK</p><h2>Choose a visual style</h2></div><p class="muted">Pick more than one. Selected styles sync with the brief.</p></div><div class="vf-styles">'+names.map(([k,a,b])=>'<button class="vf-style" data-style="'+esc(a)+'" aria-pressed="false"><img alt="" loading="lazy" src="media/'+k+'.jpg"><div><strong>'+esc(a)+'</strong><span>'+esc(b)+'</span></div></button>').join("")+'</div></section><section class="pane vf-jump" id="vf-samples"><div class="vf-banner"><div><p class="kicker">SCREENING ROOM</p><h2>Three ways to tell the story</h2></div><p class="muted">Silent motion samples with on-screen copy. Not final ads.</p></div><div class="vf-samples">'+samples.map(s=>'<article class="vf-sample"><video controls playsinline preload="none" poster="media/'+s.poster+'.jpg" aria-label="'+esc(s.name)+' motion sample"><source src="media/'+s.key+'.webm" type="video/webm"></video><section><span class="tag">'+esc(s.type)+'</span><span class="tag">'+esc(s.ratio)+'</span><h3>'+esc(s.name)+'</h3><p>'+esc(s.copy)+'</p><div class="controls"><button data-play>Play sample</button><button data-example="'+s.preset+'" data-sample="'+s.key+'">Use this setup</button></div><p data-video-error role="status" hidden>Sample playback failed in this browser.</p></section></article>').join("")+'</div></section>';
 app.insertBefore(visual,main);
 function jump(id){const x=document.getElementById(id);if(!x)return;x.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth",block:"start"});x.classList.add("vf-highlight");setTimeout(()=>x.classList.remove("vf-highlight"),1100)}
 app.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>jump(b.dataset.jump));
 const styleChecks=[...app.querySelectorAll('input[name="styles"]')];const tiles=[...app.querySelectorAll("[data-style]")];
 const sync=()=>tiles.forEach(t=>t.setAttribute("aria-pressed",String(!!styleChecks.find(c=>c.value===t.dataset.style)?.checked)));
 tiles.forEach(t=>t.onclick=()=>{styleChecks.find(c=>c.value===t.dataset.style)?.click();sync()});
 app.querySelector("#brief").addEventListener("input",sync);app.addEventListener("click",()=>queueMicrotask(sync));app.querySelector("#file").addEventListener("change",()=>setTimeout(sync,180));
 app.querySelectorAll("[data-example]").forEach(b=>b.onclick=()=>{
 const configs={reveal:{types:["Paid ad"],scenarios:["See the product in action"],styles:["Cinematic product"],engagement:["Save for later"],count:1},
 lesson:{types:["Course lesson"],scenarios:["Get the first win"],styles:["Screen walkthrough"],engagement:["Try the example"],count:1},
 social:{types:["Social short"],scenarios:["Discover the problem"],styles:["Faceless editorial"],engagement:["Save for later"],count:1}};
 app.load({...PRESETS[b.dataset.example],...configs[b.dataset.sample]},true);sync();jump("vf-queue")});
 visual.querySelectorAll("[data-play]").forEach(b=>{const a=b.closest("article"),v=a.querySelector("video");b.onclick=()=>{if(!v.paused){v.pause();return}v.play().catch(()=>a.querySelector("[data-video-error]").hidden=false)};v.addEventListener("play",()=>b.textContent="Pause sample");v.addEventListener("pause",()=>b.textContent="Play sample");v.addEventListener("ended",()=>b.textContent="Play again")}); visual.querySelectorAll("video").forEach(v=>v.addEventListener("play",()=>visual.querySelectorAll("video").forEach(alt=>{if(alt!==v)alt.pause()})));
 sync();
})();



