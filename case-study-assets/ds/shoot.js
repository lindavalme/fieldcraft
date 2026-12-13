const {chromium}=require('playwright');
const list=[['home',1440,'01-overview-home-1440'],['principles',1440,'02-what-it-protects-principles-1440'],['colour',1440,'03-color-ramps-1440'],['type',1440,'04-type-1440'],['components',1440,'05-components-overview-1440'],['c-button',1440,'06-component-button-states-1440'],['v-tone',1440,'07-voice-tone-1440'],['home',390,'08-mobile-home-390'],['colour',390,'09-mobile-color-390'],['c-button',390,'10-mobile-button-390']];
(async()=>{const b=await chromium.launch();
for(const [id,w,name] of list){const c=await b.newContext({viewport:{width:w,height:w==390?844:900},deviceScaleFactor:w==390?2:1});const p=await c.newPage();
await p.goto('file:///home/user/fieldcraft/ds-fieldcraft/dist/index.html#'+id);await p.waitForTimeout(500);
await p.screenshot({path:`/tmp/work/shots/${name}.png`,fullPage:w==390?false:false});
const h=await p.evaluate(()=>document.documentElement.scrollHeight);console.log(name,h);await c.close();}
await b.close()})();
