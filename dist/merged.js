"use strict";

const placements={
 "Instagram Reels":"Vertical short for Instagram",
 "Facebook Reels":"Vertical short for Facebook",
 "Instagram Stories":"Vertical story; usually cut as short cards",
 "Facebook or Instagram feed":"Feed ad or post; often a 4:5 edit",
 "YouTube landscape":"Standard widescreen video",
 "YouTube Shorts":"Vertical YouTube short",
 "TikTok":"Vertical TikTok edit",
 "Course player":"Lesson for a course or member area"
};
const awareness={
 "Unaware":"Has not named the problem. Start with a relatable moment, not a pitch.",
 "Problem aware":"Recognizes the problem. Show why it happens and one useful next step.",
 "Solution aware":"Knows the options. Show how your method differs.",
 "Product aware":"Knows your offer. Demonstrate it or address a specific objection.",
 "Most aware":"Ready to decide. Make the terms and next action clear."
};
const canonicalPlacements=w=>[...new Set((Array.isArray(w?.placements)?w.placements:[w?.placement]).filter(x=>typeof x==="string"&&Object.hasOwn(placements,x)))];
if(typeof module!=="undefined")module.exports={canonicalPlacements};

if(typeof document!=="undefined")(function(){
const app=document.querySelector("video-workbench"),visual=app.querySelector(".vf-top");
if(!visual||!app.form)return;
const routes={
 offer:{title:"Offer Factory · Ad Scripter",url:"https://docs.google.com/document/d/1er-IUPm6tVysWsi9_6D6KNP6g_EiXTY_On_f1xs3VvQ/edit",app:"https://online-profit-class.vercel.app/",desc:"Bring offer research, buyer awareness, proof and funnel destination into distinct ad concepts."},
 faceless:{title:"Faceless Director",url:"https://faceless-director-studio.mahara77.chatgpt.site/",desc:"Bring original ideas, a script, timed scenes and titles into the visual editor without rewriting the source."},
 editorial:{title:"Content Studio / Elite Writer",url:"https://mahara-rosy.vercel.app/",app:"https://elitewriter.insightprofit.live/content-studio",desc:"Turn a sourced story or editorial angle into a video plan. Keep the article and editorial history in their original app."}
};
const box=document.createElement("section");box.id="vf-source";box.className="pane vf-merge vf-jump";
box.innerHTML='<p class="kicker">SOURCE WORKFLOWS</p><h2>Bring an idea into the edit</h2><p class="muted">One editing workflow, three starting points. The original projects stay in their own apps. This workspace receives a copy or source reference, not a live sync.</p><div class="vf-lanes">'+Object.entries(routes).map(([id,r])=>'<article class="vf-lane"><h3>'+esc(r.title)+'</h3><p>'+esc(r.desc)+'</p><div class="controls"><button type="button" data-lane="'+id+'">'+(id==="faceless"?"Load saved 41-scene example":"Use this source")+'</button><a href="'+r.url+'" target="_blank" rel="noopener">'+(id==="offer"?"Ad Scripter SOP":"Open original")+'</a>'+(r.app?'<a href="'+r.app+'" target="_blank" rel="noopener">'+(id==="offer"?"Open Offer Factory":"Open Elite Writer")+'</a>':'')+'</div></article>').join("")+'</div><div class="vf-gates" aria-label="Review gates"><span class="tag">01 Source and claims</span><span class="tag">02 Awareness and angles</span><span class="tag">03 Script and timed shots</span><span class="tag">04 Real render and approval</span></div><p id="vf-source-status" class="vf-source-state" role="status"></p>';
visual.insertBefore(box,visual.firstElementChild);
const fd=document.createElement("details");fd.open=true;fd.className="vf-upstream";

fd.innerHTML=`
<summary>Production controls <span class="vf-optional">Optional planning details</span></summary>
<p class="vf-guidance"><strong>Start here:</strong> choose where the brief comes from. Then check where this video may appear. If you only want a draft, you can leave the rest blank.</p>
<div class="grid vf-controls-grid">
<label class="full">Where is this idea from?<select id="wf-lane" aria-describedby="wf-source-help"><option value="manual">Start here / use a sample</option><option value="offer">Offer Factory Ad Scripter</option><option value="faceless">Faceless Director</option><option value="editorial">Content Studio / Elite Writer</option></select><span class="vf-help" id="wf-source-help"></span></label>
<div class="full vf-source-fields" id="wf-source-fields" hidden>
<label><span id="wf-id-label">Source ID</span> <span class="vf-optional">if known</span><input id="wf-source-id" aria-describedby="wf-id-help"><span class="vf-help" id="wf-id-help"></span></label>
<label><span id="wf-rev-label">Source version</span> <span class="vf-optional">if known</span><input id="wf-rev" aria-describedby="wf-rev-help"><span class="vf-help" id="wf-rev-help"></span></label>
</div>
<fieldset class="full vf-choice-field"><legend>Where will the video appear?</legend><p class="vf-help" id="wf-placement-help">Check all planned placements. Leave them unchecked for an internal draft. These choices go into the handoff; they don’t automatically crop or render the video.</p><div class="vf-choice-grid" id="wf-platform" aria-describedby="wf-placement-help"></div><p id="wf-placement-count" class="vf-help" aria-live="polite"></p></fieldset>
<fieldset class="full vf-choice-field"><legend>What does the viewer already know?</legend><p class="vf-help">For ads or sales videos, choose the audience you want this draft to speak to. Pick more than one only if your team should explore different angles. Skip this for lessons or general editorial videos.</p><div class="vf-choice-grid" id="wf-awareness"></div></fieldset>
<label class="full">Opening idea or buyer question <span class="vf-optional">optional</span><textarea id="wf-hooks" rows="2" placeholder="Example: Show how to resize the template without breaking the formulas."></textarea><span class="vf-help">Write an opening idea, an objection to answer, or a question the video should resolve.</span></label>
<label class="full">Proof the editor can use <span class="vf-optional">optional</span><textarea id="wf-proof" rows="2" placeholder="Example: Link to the actual tool or point to a worked example."></textarea><span class="vf-help">Add a real source, demo, or approved example. If you don’t have proof, leave out the claim.</span></label>
<label class="full">Direction for the editor <span class="vf-optional">optional</span><textarea id="wf-notes" rows="2" placeholder="Example: Keep the card lettering unchanged. Make the steps readable with sound off."></textarea><span class="vf-help">Use this for what to show, avoid, or keep unchanged.</span></label>
</div>
<p class="vf-minor">Next: choose your formats and build the script and shot batch. These notes travel with the draft; they don’t sync the source app, spend credits, or publish.</p>
`;
app.form.insertBefore(fd,app.form.querySelector("hr"));
const $=id=>app.querySelector("#"+id), ids={sourceId:"wf-source-id",revision:"wf-rev",hooks:"wf-hooks",evidence:"wf-proof",notes:"wf-notes"};
const choices=(group,items)=>Object.entries(items).map(([v,d])=>'<label class="vf-option"><input type="checkbox" name="'+group+'" value="'+esc(v)+'"><span><strong>'+esc(v)+'</strong><small>'+esc(d)+'</small></span></label>').join("");
$("wf-platform").innerHTML=choices("wf-placement",placements);$("wf-awareness").innerHTML=choices("wf-awareness",awareness);
const guidance={
 manual:["Use this for a new idea, a sample, or work that doesn’t live in another app.","",""],
 offer:["For an existing offer. Use the offer you opened to identify the edition. This is a reference, not a live lookup.","Offer UUID","Offer edition or revision","Copy the offer ID from the Offer Factory URL after #offer-.","Example: Front end v5 / tracker RC2."],
 faceless:["For an existing Faceless Director project. Load the 41-scene example above to fill these fields for you.","Faceless project ID","Workspace revision","Copy the project ID from its source record or leave blank.","Use the revision shown in the source workspace."],
 editorial:["For an article, pitch, or editorial brief in Content Studio or Elite Writer. It stays in the original app.","Article or brief ID","Article version","Use the reference from the article or brief, if available.","Example: Draft 2 or the saved revision date."]
};
let sourceProject=null;
const checked=name=>[...app.querySelectorAll('[name="'+name+'"]:checked')].map(i=>i.value);
const update=()=>{const lane=$("wf-lane").value,[msg,label,rev,idHelp,revHelp]=guidance[lane]||guidance.manual;$("wf-source-help").textContent=msg;$("wf-source-fields").hidden=lane==="manual";$("wf-id-label").textContent=label;$("wf-rev-label").textContent=rev;$("wf-id-help").textContent=idHelp||"";$("wf-rev-help").textContent=revHelp||"";const n=checked("wf-placement").length;$("wf-placement-count").textContent=n?n+(n===1?" placement selected":" placements selected"):"No placements selected. Internal draft.";};
const read=()=>{const selected=checked("wf-placement");return {lane:$("wf-lane").value,...Object.fromEntries(Object.entries(ids).map(([k,id])=>[k,clean($(id).value)])),placement:selected[0]||"Unspecified / internal",placements:selected,awareness:checked("wf-awareness"),gate:{verifiedRender:false,publicationAuthorized:false,mediaSpendUsd:0},...(sourceProject?{sourceProject}:{})}};
const show=w=>{w=w&&typeof w==="object"?w:{};$("wf-lane").value=Object.hasOwn(routes,w.lane)?w.lane:"manual";for(const [k,id] of Object.entries(ids))$(id).value=clean(w[k]);const planned=canonicalPlacements(w);for(const c of app.querySelectorAll('[name="wf-placement"]'))c.checked=planned.includes(c.value);for(const c of app.querySelectorAll('[name="wf-awareness"]'))c.checked=Array.isArray(w.awareness)&&w.awareness.includes(c.value);sourceProject=w.sourceProject??null;update()};
app.getWorkflow=read;app.setWorkflow=show;
$("wf-lane").addEventListener("change",()=>{sourceProject=null;$("wf-source-id").value="";$("wf-rev").value="";update()});
$("wf-platform").addEventListener("change",update);
try{show(JSON.parse(localStorage.getItem(KEY)||"null")?.workflow)}catch{show({})}
app.addEventListener("click",e=>{if(e.target.closest("[data-load],#new,[data-example]"))show({})},true);
const scroll=x=>x.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
box.querySelectorAll("[data-lane]").forEach(b=>b.onclick=async()=>{
 const lane=b.dataset.lane;if(lane!=="faceless"){const existing=read();show({...existing,lane,sourceId:existing.lane===lane?existing.sourceId:"",revision:existing.lane===lane?existing.revision:"",sourceProject:existing.lane===lane?existing.sourceProject:null});fd.open=true;$("vf-source-status").textContent=lane==="offer"?"Add the exact offer ID and edition, buyer awareness, a real proof point and intended placement.":"Add the source article ID and revision, what the viewer should learn and the evidence the script can cite.";scroll(fd);return}
 if(app.packet&&!window.confirm("Replace the displayed draft queue with a copy of the saved Faceless Director storyboard? The original project is unchanged. Export any unsaved edits first."))return;
 try{b.disabled=true;const response=await fetch("faceless-snapshot.json");if(!response.ok)throw Error("Saved storyboard snapshot unavailable.");const snapshot=await response.json(),p=snapshot.project;
 app.load({brand:"Faceless Director",name:p.title,id:snapshot.id,edition:"Workspace revision "+snapshot.revision,audience:snapshot.channel.audience,outcome:snapshot.channel.promise,proof:"Owner storyboard only. Illustrative examples; confirm original illustrations and any factual claims before publishing.",action:"Choose one result for today.",types:["YouTube explainer"],scenarios:["Discover the problem"],styles:["Faceless editorial"],engagement:["Try the example"],count:1},false);
 show({lane,sourceId:snapshot.id,revision:String(snapshot.revision),placements:["YouTube landscape"],notes:"Retained original approved-source fields. For new media use graphite, warm neutral, cream and amber; replace violet color directions in the edit copy only.",sourceProject:p});
 app.build();const v=app.packet.variants[0];let t=0;v.shots=p.scenes.map(s=>{const start=t;t=Math.round((t+(Number(s.duration)||0))*10)/10;return {start,end:t,purpose:s.title,voiceover:s.text,onScreen:s.title,firstFrame:"Use the registered Faceless Director scene as the source. Original visual direction is preserved in the packet; recolor to neutral graphite and amber in any new media.",motion:"Subtle push-in or hard cut on the narration beat; no flashing.",lastFrame:"Leave lower quarter clear for captions.",sound:"Match narration; avoid intrusive cues.",asset:"Faceless Director scene "+s.id}});v.seconds=t;
 app.render();document.querySelector("#resultDesc").textContent="Imported "+p.scenes.length+" original scenes, with the source script, ideas, title options and visual prompts preserved in the batch export. This is not rendered footage.";app.say(p.scenes.length+" original storyboard scenes loaded.");$("vf-source-status").textContent="Source: private Faceless Director revision "+snapshot.revision+". The original is unchanged.";scroll($("vf-queue"));
 }catch(err){$("vf-source-status").textContent="Could not load the saved storyboard. "+err.message}finally{b.disabled=false}
});
})();

