
const prefix='stride-static-'
const current=prefix+'69ca484d5b239e'
const allowed=new Set(["icon192.png","icon512.png","index.html","licenses.txt","manifest.webmanifest","mark.svg","art/beef.webp","art/chicken.webp","art/cod.webp","art/dates.webp","art/eggs.webp","art/oats.webp","art/pasta.webp","art/salad.webp","art/salmon.webp","art/shoe.webp","art/snack.webp","art/trail.webp","art/weights.webp","art/wrap.webp","art/yogurt.webp","assets/dm-sans-latin-ext-wght-normal-BOFOeGcA.woff2","assets/dm-sans-latin-wght-normal-Xz1IZZA0.woff2","assets/index-BWnBwBn3.js","assets/index-BX3lXqP3.css","assets/index-DJnF0yph.js","assets/manrope-cyrillic-ext-wght-normal-CjXd_BBD.woff2","assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","assets/manrope-greek-wght-normal-DYTlBpHj.woff2","assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2","assets/ort-wasm-simd-threaded-xRxoZKkW.mjs","assets/ort-wasm-simd-threaded-_SXXjhZY.wasm","assets/ort.wasm.bundle.min-BeB5Dsfq.js","assets/productCode-DnZUQ9Aa.js","assets/scanFood-CY73Wi0D.js","assets/scanLabel-C76lDes2.js","assets/scanPlate-dHkrJB5h.js","assets/scanStats-DTYwahBY.js","assets/zxing_reader-xXr49bmf.wasm","foodmodel/aiy-food.onnx","foodmodel/Apache-2.0.txt","foodmodel/efficientnet-lite4-11-int8.onnx","foodmodel/foodseg-MIT.txt","foodmodel/foodseg-mobilenet.onnx","foodmodel/mobilenetv2-12-int8.onnx","foodmodel/mobilenet_v2_food101.onnx","foodmodel/NOTICE.txt","foodmodel/ONNX-runtime-MIT.txt","foodmodel/tinyclip-food.onnx","foodmodel/TinyCLIP-MIT.txt","foodmodel/yolox_nano.onnx","ocr/eng.traineddata.gz","ocr/LICENSE.txt","ocr/NOTICE.txt","ocr/tesseract-core-lstm.wasm.js","ocr/worker.min.js","ocr/worker.min.js.LICENSE.txt","./"].map(p=>new URL(p,self.registration.scope).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(current)
 await cache.addAll(["./","icon192.png","icon512.png","manifest.webmanifest","mark.svg","art/beef.webp","art/chicken.webp","art/cod.webp","art/dates.webp","art/eggs.webp","art/oats.webp","art/pasta.webp","art/salad.webp","art/salmon.webp","art/shoe.webp","art/snack.webp","art/trail.webp","art/weights.webp","art/wrap.webp","art/yogurt.webp","assets/dm-sans-latin-ext-wght-normal-BOFOeGcA.woff2","assets/dm-sans-latin-wght-normal-Xz1IZZA0.woff2","assets/index-BWnBwBn3.js","assets/index-BX3lXqP3.css","assets/index-DJnF0yph.js","assets/manrope-cyrillic-ext-wght-normal-CjXd_BBD.woff2","assets/manrope-cyrillic-wght-normal-DfGDO6bq.woff2","assets/manrope-greek-wght-normal-DYTlBpHj.woff2","assets/manrope-latin-ext-wght-normal-C-cYlMBm.woff2","assets/manrope-latin-wght-normal-B6Sd7_ZV.woff2","assets/manrope-vietnamese-wght-normal-CYN2vEce.woff2"].map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==current)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET')return
 const url=new URL(req.url)
 url.hash=''
 if(!allowed.has(url.href))return
 event.respondWith((async()=>{
  const cache=await caches.open(current)
  const match=await cache.match(url.href)
  if(req.mode==='navigate'){
    try{const fresh=await fetch(req,{cache:'no-cache'});if(fresh.ok)return fresh}catch{}
  }
  if(match)return match
  const r=await fetch(req)
  if(r.ok&&r.status===200)try{await cache.put(url.href,r.clone())}catch{}
  return r
 })())
})
