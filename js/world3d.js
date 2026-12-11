(() => {
  "use strict";
  const view=document.getElementById("world3dView");
  const canvas=document.getElementById("world3dCanvas");
  const toggle=document.getElementById("world3dToggle");
  const farmView=document.getElementById("farmViewport");
  if(!view||!canvas||!toggle||!farmView)return;
  const ctx=canvas.getContext("2d");
  let active=false,raf=0,lastDraw=0;
  const palettes={
    garden:["#8dcf76","#72b85f","#4b9347"],
    greenhouse:["#b5df9a","#83c98a","#4c9c71"],
    moon:["#a7a6d8","#777bb4","#4d518d"],
    desert:["#e8c27b","#c99b55","#a8783d"],
    ocean:["#8ed8d2","#58b8b2","#388e91"],
    volcano:["#d58b63","#b95e4a","#793f3e"],
    enchanted:["#9cce9d","#6eae85","#497e70"],
    winter:["#dcecf2","#a9c9d8","#779bab"],
    savanna:["#d4c879","#b4a95d","#8e8747"],
    crystal:["#b7b6e6","#898bd1","#5d62a9"],
    candy:["#f2b6d6","#d88ab8","#ad6398"],
    sky:["#c5e4f7","#91c7e7","#609cc8"],
    jungle:["#83c58d","#5da86b","#39794f"],
    marsh:["#9ab99a","#718f7a","#4e6c61"]
  };
  function roundedRect(x,y,w,h,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();}
  function draw(){
    if(!active)return;
    const now=performance.now();
    if(now-lastDraw<200){raf=requestAnimationFrame(draw);return;}
    lastDraw=now;
    const source=window.GAG_WORLD_SOURCE?.();
    const farm=source?.farm,crops=source?.crops||{};
    if(!farm?.t?.length){raf=requestAnimationFrame(draw);return;}
    const dpr=Math.min(window.devicePixelRatio||1,2);
    const width=Math.max(320,view.clientWidth),height=Math.max(260,view.clientHeight);
    if(canvas.width!==Math.floor(width*dpr)||canvas.height!==Math.floor(height*dpr)){
      canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);
      canvas.style.width=width+"px";canvas.style.height=height+"px";
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const biome=source.biome||"garden",colors=palettes[biome]||palettes.garden;
    const cols=farm.w,rows=farm.h;
    const tileW=Math.min((width-40)/(cols+rows)*2,62);
    const tileH=tileW*.52;
    const totalW=(cols+rows)*tileW/2,totalH=(cols+rows)*tileH/2;
    const scale=Math.min(1.15,(width-24)/Math.max(1,totalW),(height-55)/Math.max(1,totalH+70));
    const ox=(width-totalW*scale)/2+tileW*scale/2;
    const oy=Math.max(25,(height-totalH*scale)/2+8);
    ctx.clearRect(0,0,width,height);
    const bg=ctx.createLinearGradient(0,0,0,height);bg.addColorStop(0,"#d8edfa");bg.addColorStop(1,"#f1f8e9");
    ctx.fillStyle=bg;ctx.fillRect(0,0,width,height);
    // distant rounded hills
    ctx.fillStyle="#a9d1a0";ctx.beginPath();ctx.ellipse(width*.18,height*.24,width*.28,48,0,0,Math.PI*2);ctx.ellipse(width*.82,height*.25,width*.32,58,0,0,Math.PI*2);ctx.fill();
    const iso=(x,y)=>({x:ox+(x-y)*tileW*.5*scale,y:oy+(x+y)*tileH*.5*scale});
    for(let sum=0;sum<cols+rows-1;sum++){
      for(let y=0;y<rows;y++){
        const x=sum-y;if(x<0||x>=cols)continue;
        const index=y*cols+x,tile=farm.t[index]||{},p=iso(x,y),w=tileW*scale,h=tileH*scale,depth=8*scale;
        const top=colors[0],side=colors[1],front=colors[2];
        // raised soil block with front and right side faces
        ctx.beginPath();ctx.moveTo(p.x,p.y+h*.5);ctx.lineTo(p.x+w*.5,p.y);ctx.lineTo(p.x+w,p.y+h*.5);ctx.lineTo(p.x+w*.5,p.y+h);ctx.closePath();ctx.fillStyle=top;ctx.fill();
        ctx.beginPath();ctx.moveTo(p.x+w*.5,p.y+h);ctx.lineTo(p.x+w,p.y+h*.5);ctx.lineTo(p.x+w,p.y+h*.5+depth);ctx.lineTo(p.x+w*.5,p.y+h+depth);ctx.closePath();ctx.fillStyle=side;ctx.fill();
        ctx.beginPath();ctx.moveTo(p.x+w*.5,p.y+h);ctx.lineTo(p.x,p.y+h*.5);ctx.lineTo(p.x,p.y+h*.5+depth);ctx.lineTo(p.x+w*.5,p.y+h+depth);ctx.closePath();ctx.fillStyle=front;ctx.fill();
        ctx.strokeStyle="#ffffff66";ctx.lineWidth=1;ctx.stroke();
        if(tile.crop){
          const crop=crops[tile.crop]||{},ready=Number(tile.stage)>=3;
          const cx=p.x+w*.5,cy=p.y+h*.48;
          ctx.strokeStyle="#387d45";ctx.lineWidth=Math.max(2,3*scale);ctx.beginPath();ctx.moveTo(cx,cy+2);ctx.quadraticCurveTo(cx-3*scale,cy-13*scale,cx,cy-25*scale);ctx.stroke();
          ctx.fillStyle="#55a85b";ctx.beginPath();ctx.ellipse(cx-8*scale,cy-12*scale,9*scale,4*scale,-.45,0,Math.PI*2);ctx.ellipse(cx+8*scale,cy-17*scale,9*scale,4*scale,.45,0,Math.PI*2);ctx.fill();
          if(ready){
            ctx.fillStyle="#f8c95d";ctx.beginPath();ctx.arc(cx,cy-27*scale,9*scale,0,Math.PI*2);ctx.fill();
            ctx.strokeStyle="#ffffffaa";ctx.lineWidth=1.5;ctx.stroke();
            ctx.font=`${Math.max(11,17*scale)}px system-ui`;ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(crop.e||"🍓",cx,cy-28*scale);
          }else{
            ctx.fillStyle="#e9b5a3";ctx.beginPath();ctx.arc(cx,cy-22*scale,5*scale,0,Math.PI*2);ctx.fill();
          }
        }
      }
    }
    ctx.textAlign="center";ctx.font="700 13px system-ui";ctx.fillStyle="#284b34";ctx.fillText("Fazenda em perspectiva",width/2,height-15);
    raf=requestAnimationFrame(draw);
  }
  function setActive(next){
    active=!!next;
    view.classList.toggle("hidden",!active);
    farmView.classList.toggle("hidden",active);
    toggle.setAttribute("aria-pressed",String(active));
    toggle.textContent=active?"🪴 Ver em 2D":"🌄 Ver em 3D";
    if(active){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);}
    else cancelAnimationFrame(raf);
  }
  toggle.addEventListener("click",()=>setActive(!active));
  window.addEventListener("resize",()=>{if(active){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw);}});
})();
