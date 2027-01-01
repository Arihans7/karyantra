// Hides the restart of the film: blends 12 extra frames (168 to 180) into the first 12.
// Copy frames 0 to 167 into out/seamless first, then run this from render-src.
const s=require('sharp');const N=168,K=12;const f=i=>`out/loop/${String(i).padStart(4,'0')}.png`;
(async()=>{for(let i=0;i<K;i++){const a=await s(f(N+i)).removeAlpha().raw().toBuffer({resolveWithObject:true}),b=await s(f(i)).removeAlpha().raw().toBuffer();const w=(i+1)/(K+1);const o=Buffer.alloc(b.length);for(let j=0;j<o.length;j++)o[j]=Math.round(a.data[j]*(1-w)+b[j]*w);await s(o,{raw:a.info}).png().toFile(`out/seamless/${String(i).padStart(4,'0')}.png`)}
const g=i=>s(`out/seamless/${String(i).padStart(4,'0')}.png`).resize(480).greyscale().raw().toBuffer();const d=async(a,b)=>{const[x,y]=[await g(a),await g(b)];let t=0;for(let i=0;i<x.length;i++)t+=Math.abs(x[i]-y[i]);return(t/x.length).toFixed(3)};
console.log('seam 167-0',await d(167,0),'| 0-1',await d(0,1),'| 11-12',await d(11,12),'| 80-81',await d(80,81));await s('out/seamless/0000.png').webp({quality:84}).toFile('../public/render/gearbox.webp')})()
