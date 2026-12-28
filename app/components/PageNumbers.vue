<script setup>
const props=defineProps({total:Number,page:Number,type:String})
const {t}=useSite()
const path=n=>{
 const params=new URLSearchParams()
 if(props.type==='news')params.set('type','news')
 if(n>1)params.set('page',String(n))
 return (props.type==='tv'?'/tv':'/article')+(params.size?'?'+params:'')
}
</script>
<template><div role="navigation" v-if="total>1" class="pages" :aria-label="t('Страницы','Sahifalar')">
<SiteLink v-for="n in total" :key="n" :to="path(n)" :aria-current="n===page?'page':undefined">{{n}}</SiteLink>
</div></template>