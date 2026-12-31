// Numeric inputs are limited to 0 to 1,000,000 unless a tighter range is
// stated, so a stray extra digit can never produce a wild demo result.
export function clampNumber(value, min = 0, max = 1000000) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
export function makePosts(topic=''){const t=String(topic).trim().slice(0,2000)||'a lesson from building';return[{platform:'LinkedIn',text:`I learned ${t}. The useful part was not the tool, it was the workflow around it, the owner, and the metric.`},{platform:'X',text:`${t}. Small system, clear owner, measured result.`},{platform:'Threads',text:`Thinking about ${t} today. What would you test first?`}]}
export function postPlan(topic='',volume=12){const raw=Number(volume);const volumeUsed=Math.round(clampNumber(volume));const note=!Number.isFinite(raw)||raw!==volumeUsed?' Planned posts were limited to 0 to 10,00,000 per month for this demo.':'';return{posts:makePosts(topic),volumeUsed,note}}
export function enquiryCheck(e){return Boolean(e&&typeof e.name==='string'&&e.name.trim()&&e.name.length<=120&&typeof e.email==='string'&&e.email.length<=160&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.email)&&typeof e.message==='string'&&e.message.trim()&&e.message.length<=2000)}
