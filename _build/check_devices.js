// Before publishing layout changes: serve site/ on port 8766 and run  node _build/check_devices.js / /products/<a-mug>.html /cases/ ...
// Checks 10 phone/tablet/desktop sizes in both orientations for cropped product images and sideways scrolling.
// every homepage/product image: is it cropped (object-fit:cover with a different shape)? any sideways overflow?
const {chromium}=require('playwright');
const DEV=[["iPhone SE",375,667,2],["iPhone 15",390,844,3],["iPhone 15 landscape",844,390,3],["Pixel 7",412,915,2.6],["iPad portrait",820,1180,2],["iPad landscape",1180,820,2],["iPad Pro landscape",1366,1024,2],["Laptop",1280,800,1],["Desktop",1440,900,1],["Wide",1920,1080,1]];
const PAGES=process.argv.slice(2).length?process.argv.slice(2):['/','/products/life-is-better-with-dogs-mug.html','/cases/'];
(async()=>{const b=await chromium.launch();
for (const [n,w,h,s] of DEV){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:s});
 await p.addInitScript(()=>{try{localStorage.setItem('nv_guide_off','1')}catch(e){}});
 for (const u of PAGES){await p.goto('http://localhost:8766'+u);await p.evaluate(()=>document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager'));await p.waitForTimeout(900);
  const r=await p.evaluate(()=>{const out=[];for(const i of document.querySelectorAll('main img, main video')){const cs=getComputedStyle(i);const bb=i.getBoundingClientRect();if(!bb.width||!bb.height)continue;
    const nw=i.naturalWidth||i.videoWidth,nh=i.naturalHeight||i.videoHeight;if(!nw)continue;
    const rad=parseFloat(cs.borderTopLeftRadius)||0;if(rad>=bb.width*0.2&&cs.objectFit!=='contain')out.push('ROUND-CROP '+(i.getAttribute('src')||'').split('/').pop().slice(0,30));
    if(cs.objectFit==='cover'){const ra=bb.width/bb.height,na=nw/nh,d=Math.abs(ra-na)/na;if(d>0.03)out.push((i.closest('[class]')||i).className.split(' ')[0]+' '+(i.getAttribute('src')||'').split('/').pop().slice(0,30)+' '+Math.round(d*100)+'%')}}
    return {crop:[...new Set(out)],ov:document.documentElement.scrollWidth>innerWidth+1}});
  console.log(n.padEnd(20),u.padEnd(42),'overflow:',r.ov,'cropped:',r.crop.length?r.crop.join(' | '):'none');}
 await p.close();}
await b.close()})();
