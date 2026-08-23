"use client";
import { useState } from "react";
type Sound = "honk" | "engine" | "dig";
function PartArt({ part }: { part: string }) {
  return <div className={`partArt ${part}`} aria-hidden="true">
    {part === "bucket" && <><i className="bucketBowl"/><i className="bucketTeeth"/></>}
    {part === "boom" && <><i className="boomMain"/><i className="boomStick"/><i className="boomCylinder"/><i className="pin pinOne"/><i className="pin pinTwo"/></>}
    {part === "cabArt" && <><i className="cabShell"/><i className="cabFront"/><i className="cabSide"/><i className="cabDoor"/></>}
    {part === "tracks" && <><i className="trackFrame"/><i className="wheel wheelOne"/><i className="wheel wheelTwo"/><i className="wheel wheelThree"/></>}
  </div>;
}
export default function Home() {
  const [scoops,setScoops]=useState(0); const [message,setMessage]=useState("点一点土堆，帮挖掘机装车吧！");
  const playSound=(sound:Sound)=>{const AudioCtx=window.AudioContext||(window as typeof window&{webkitAudioContext:typeof AudioContext}).webkitAudioContext;const ctx=new AudioCtx();const gain=ctx.createGain();gain.gain.setValueAtTime(.1,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+(sound==="engine"?.8:.4));gain.connect(ctx.destination);if(sound==="dig"){const buffer=ctx.createBuffer(1,ctx.sampleRate*.35,ctx.sampleRate);const data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(1-i/data.length);const source=ctx.createBufferSource();source.buffer=buffer;source.connect(gain);source.start()}else{const osc=ctx.createOscillator();osc.type=sound==="honk"?"square":"sawtooth";osc.frequency.setValueAtTime(sound==="honk"?165:75,ctx.currentTime);if(sound==="engine")osc.frequency.linearRampToValueAtTime(105,ctx.currentTime+.8);osc.connect(gain);osc.start();osc.stop(ctx.currentTime+(sound==="engine"?.8:.4))}};
  const speak=(text:string)=>{if(!("speechSynthesis" in window))return;window.speechSynthesis.cancel();const voice=new SpeechSynthesisUtterance(text);voice.lang="zh-CN";voice.rate=.78;voice.pitch=1.25;window.speechSynthesis.speak(voice)};
  const scoop=()=>{playSound("dig");const next=Math.min(scoops+1,3);setScoops(next);setMessage(next===3?"装满啦！你真是厉害的小小工程师！":`挖了 ${next} 铲，再来一铲！`)};
  return <main>
    <section className="hero"><nav aria-label="页面导航"><a href="#know">认一认</a><a href="#listen">听一听</a><a href="#play">玩一玩</a></nav><div className="heroCopy"><p className="eyebrow">👷 小小工程师集合！</p><h1>挖掘机，出发！</h1><p>看一看、听一听、动动小手。<br/>今天我们一起开工啦！</p><a className="start" href="#know">开始探索 <span>↓</span></a></div><img src="/excavator-hero.png" alt="草地上正在挖土的黄色卡通挖掘机"/></section>
    <section className="section know" id="know"><p className="kicker">👀 认一认</p><h2>挖掘机有这些好帮手</h2><p className="subtitle">这是挖掘机真正的部件形状。点一点卡片，听听它叫什么。</p><div className="parts">{[["bucket","铲斗","弯弯的斗口挖土、装石头"],["boom","大臂","两节长臂伸得高、够得远"],["cabArt","驾驶室","有车窗和车门，司机坐这里"],["tracks","履带","宽宽的履带稳稳走过泥土地"]].map(([part,title,desc])=><button key={title} onClick={()=>speak(`${title}。${desc}`)}><PartArt part={part}/><strong>{title}</strong><small>{desc}</small><i>🔊 点我听</i></button>)}</div></section>
    <section className="section listen" id="listen"><p className="kicker">👂 听一听</p><h2>猜猜是什么声音？</h2><p className="subtitle">把音量调小一点，再按圆圆的按钮。</p><div className="sounds"><button onClick={()=>playSound("engine")}><span>🚜</span><b>轰隆隆</b><small>发动机启动</small></button><button onClick={()=>playSound("honk")}><span>📣</span><b>嘟嘟嘟</b><small>小喇叭问好</small></button><button onClick={()=>playSound("dig")}><span>🪨</span><b>沙沙沙</b><small>铲斗正在挖土</small></button></div></section>
    <section className="section play" id="play"><p className="kicker">🕹️ 玩一玩</p><h2>帮挖掘机装满小货车</h2><p className="subtitle">需要三铲土。点一下大土堆，就挖一铲！</p><div className="game" aria-live="polite"><button className="dirt" onClick={scoop} disabled={scoops===3} aria-label="挖一铲土"><span>🪨</span><b>点我挖土</b></button><div className="arrow">➜</div><div className="truck" aria-label={`小货车里有 ${scoops} 铲土`}><div className="truckBed">{Array.from({length:scoops}).map((_,i)=><span key={i}>🟤</span>)}</div><div className="truckCab">🚚</div></div></div><p className="gameMessage">{message}</p>{scoops===3&&<button className="again" onClick={()=>{setScoops(0);setMessage("点一点土堆，帮挖掘机装车吧！")}}>再玩一次 ↻</button>}</section>
    <footer><div>🚧</div><h2>今天的工程完成啦！</h2><p>你认识了挖掘机，还帮它装满了小货车。真棒！</p><button onClick={()=>speak("你真是厉害的小小工程师！")}>⭐ 领取语音表扬</button><small>声音需要点击后才会播放 · 建议家长陪伴使用</small></footer>
  </main>;
}
