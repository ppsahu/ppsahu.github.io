<script lang="ts">
  import { ArrowUpRight, Braces, Database, Fingerprint, GitBranch, Radio, ShieldCheck, Sparkles } from '@lucide/svelte';
  const nodes = [
    { name: 'API gateway', tag: 'RECEIVE', icon: Braces, x: 23, y: 20, description: 'Give each request a clear entry point. Validate inputs before work moves downstream.' },
    { name: 'Identity', tag: 'VERIFY', icon: Fingerprint, x: 77, y: 20, description: 'Connect identity checks and external verification services to the decision flow.' },
    { name: 'Decision engine', tag: 'ORCHESTRATE', icon: GitBranch, x: 50, y: 49, description: 'Turn business policies into explicit decisions and dependable backend workflows.' },
    { name: 'Event stream', tag: 'PROPAGATE', icon: Radio, x: 23, y: 79, description: 'Carry decisions between services so downstream systems can stay in sync.' },
    { name: 'Persistence', tag: 'PRESERVE', icon: Database, x: 77, y: 79, description: 'Keep state transitions and data integrity at the center of the design.' }
  ];
  let selected = $state(2);
  const node = $derived(nodes[selected]);
</script>
<div class="atlas">
  <div class="atlas-title"><span><i></i> SYSTEMS, CONNECTED</span><span>01 — 05</span></div>
  <div class="atlas-map" aria-label="Interactive backend architecture">
    <div class="atlas-orbit orbit-a"></div><div class="atlas-orbit orbit-b"></div>
    <svg viewBox="0 0 500 340" preserveAspectRatio="none" aria-hidden="true">
      <path class="wire" d="M115 68 L250 167 L385 68 M250 167 L115 269 M250 167 L385 269 M115 68 Q250 -20 385 68 M115 269 Q250 345 385 269" />
      <path class="packet" d="M115 68 L250 167 L385 269" />
      <path class="packet packet-two" d="M385 68 L250 167 L115 269" />
    </svg>
    {#each nodes as n, i}
      <button class={{chosen: selected === i, core: i === 2}} style:left={n.x+'%'} style:top={n.y+'%'} aria-pressed={selected === i} onclick={() => selected = i}>
        <span class="node-icon"><n.icon size={i === 2 ? 26 : 21}/></span><b>{n.name}</b><small>{n.tag}</small>
      </button>
    {/each}
    <span class="map-coordinate">REQUEST → DECISION → EVENT</span>
  </div>
  <div class="atlas-inspector" aria-live="polite"><span class="inspector-icon"><ShieldCheck size={20}/></span><div><small>EXPLORE THE ARCHITECTURE</small><strong>{node.name}</strong><p>{node.description}</p></div></div>
  <a href="#lab" class="atlas-link"><Sparkles size={14}/> Step inside the engineering lab <ArrowUpRight size={16}/></a>
</div>
<style>
  .atlas{--aqua:#a5ebdc;position:relative;color:#eff1ff;background:#161b30;border:1px solid #ffffff20;border-radius:26px;padding:24px 24px 16px;box-shadow:0 25px 80px #30346b23,inset 0 1px 0 #ffffff14;isolation:isolate;transform:rotate(1deg)}
  .atlas:before{content:'';position:absolute;inset:-1px;border-radius:inherit;background:radial-gradient(ellipse at 100% 0,#7460e940,transparent 60%);z-index:-1;pointer-events:none}
  .atlas-title{display:flex;justify-content:space-between;font-size:11px;letter-spacing:1.7px;color:#b0bbd1;gap:12px}.atlas-title>span:first-child{display:flex;align-items:center;gap:8px}.atlas-title i{width:6px;height:6px;border-radius:50%;background:var(--aqua);box-shadow:0 0 12px var(--aqua)}
  .atlas-map{position:relative;height:340px;margin:10px -4px 8px;background-image:radial-gradient(#a0acc22a 1px,transparent 1px);background-size:18px 18px;border-radius:20px}
  .atlas-map>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none}.wire{stroke:#7d8ba650;stroke-width:1}.packet{stroke:var(--aqua);stroke-width:2;stroke-dasharray:9 400;animation:transmit 6s linear infinite}.packet-two{stroke:#b2a0ff;animation-delay:-3s}
  .atlas-map button{position:absolute;translate:-50% -50%;border:0;background:none;color:#cad2e9;display:flex;flex-direction:column;align-items:center;gap:4px;width:135px;z-index:2;padding:5px;transition:transform .25s}.atlas-map button:hover{transform:translateY(-4px)}.node-icon{display:grid;place-items:center;background:#222c43;border:1px solid #6f84a75a;border-radius:14px;width:49px;height:49px;box-shadow:0 8px 20px #0004;color:#becbec;transition:.25s}.atlas-map button.chosen .node-icon{border-color:var(--aqua);box-shadow:0 0 0 5px #a5ebdc0d,0 0 28px #a5ebdc23;color:var(--aqua)}.atlas-map button b{font-size:12px;font-weight:500;background:#161b30d9;padding:0 5px}.atlas-map button small{font-size:10px;letter-spacing:1.5px;color:#7f93b1}.core .node-icon{width:66px;height:66px;border-radius:20px;background:linear-gradient(140deg,#574a91,#233a4b)}.map-coordinate{position:absolute;bottom:0;left:0;right:0;text-align:center;font-size:10px;letter-spacing:2px;color:#7f93b1}
  .atlas-orbit{position:absolute;width:210px;height:210px;border-radius:50%;border:1px solid #9bace512;left:50%;top:48%;translate:-50% -50%;pointer-events:none}.orbit-b{width:275px;height:275px;border-style:dashed;animation:rotate-ring 80s linear infinite}.atlas-inspector{display:flex;gap:12px;background:#ffffff06;border:1px solid #ffffff0e;border-radius:14px;padding:16px;min-height:141px}.inspector-icon{color:var(--aqua);padding-top:5px}.atlas-inspector small{font-size:10px;letter-spacing:1.5px;color:#8f9bb7;display:block}.atlas-inspector strong{font-size:16px;font-weight:500;display:block;margin:3px 0}.atlas-inspector p{font-size:12px;line-height:1.65;color:#b2bed3;margin:0;max-width:340px}.atlas-link{display:flex;gap:8px;align-items:center;font-size:12px;color:#c5d2e9;padding:16px 2px 0}.atlas-link>:global(svg:last-child){margin-left:auto}
  @keyframes transmit{to{stroke-dashoffset:-818}}@keyframes rotate-ring{to{rotate:360deg}}
  :global(.paused) .packet,:global(.paused) .orbit-b{animation-play-state:paused}
  @media(prefers-reduced-motion:reduce){.packet,.orbit-b{animation:none}.atlas-map button{transition:none}}
  @media(max-width:760px){.atlas{width:100%;max-width:540px;margin:15px auto 0;transform:none;padding:20px}.atlas-map{height:310px}.atlas-inspector{min-height:125px}.atlas-inspector p{font-size:13px}.atlas-title{font-size:10px}}
</style>
