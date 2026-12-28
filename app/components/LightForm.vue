<script setup>
const props=defineProps({mode:{type:String,default:'loop'}})
const id=useId().replace(/[^a-z0-9]/gi,'')
const lines=computed(()=>{
 const wave=props.mode==='wave'
 return Array.from({length:wave?60:76},(_,i)=>{
   const u=i/(wave?59:76),turn=u*Math.PI*2
   const pts=Array.from({length:109},(_,k)=>{
     const a=k*Math.PI/54
     let x,y,z
     if(wave){
       const t=k/108
       x=850*t-115
       y=202+Math.sin(7*t+u*2.7)*94+(u-.5)*152
       z=Math.cos(t*7+u*2.7)
     }else{
       const twist=props.mode==='orb'?0:Math.sin(a*3+0.3)*32
       const r=139+twist+53*Math.cos(turn+a*2)
       x=r*Math.cos(a)
       y=r*Math.sin(a)
       z=57*Math.sin(turn+a*2)+50*Math.sin(2*a)
       if(props.mode==='orb'){
         x=184*Math.cos(a)*Math.cos(turn/2)
         y=184*Math.sin(a)
         z=184*Math.cos(a)*Math.sin(turn/2)
       }
       const tilt=props.mode==='orb'?0.77:0.58
       const vertical=y*Math.cos(tilt)-z*Math.sin(tilt)
       const depth=z*Math.cos(tilt)+y*Math.sin(tilt)
       const f=860/(860-depth)
       y=210+f*(vertical*.89-x*.46)
       x=310+f*(x*.89+vertical*.46)
     }
     return x.toFixed(1)+','+y.toFixed(1)
   })
   return {d:'M'+pts.join('L'),opacity:(0.28+0.65*(1+Math.sin(turn+1.3))/2).toFixed(2)}
 })
})
</script>
<template>
<svg class="lightform" :class="mode" viewBox="0 0 600 440" fill="none" aria-hidden="true" focusable="false">
 <defs><linearGradient :id="id" x1=".04" y1=".85" x2=".93" y2=".15"><stop stop-color="#8e64ff"/><stop offset=".32" stop-color="#577eff"/><stop offset=".52" stop-color="#dcfaff"/><stop offset=".76" stop-color="#59cfff"/><stop offset="1" stop-color="#9f85ff"/></linearGradient></defs>
 <g :stroke="'url(#'+id+')'" stroke-width="1.15"><path v-for="(line,i) in lines" :key="i" :d="line.d" :opacity="line.opacity"/></g>
 <path v-for="i in [2,20,49]" :key="i" class="glint" :d="lines[i].d" stroke="white" stroke-width="2" pathLength="100" stroke-dasharray="2 98" :style="{animationDelay:-i/7+'s'}"/>
</svg>
</template>