<script lang="ts">
  import { ArrowDown, ArrowRight, ArrowUpRight, Code2 } from '@lucide/svelte';
  import Art from './Art.svelte';
  import { projects, type Project } from '../data';
  let { onOpen, onLab }: { onOpen: (project: Project) => void; onLab: (project: Project) => void } = $props();
  let chosen = $state(0);
  const project = $derived(projects[chosen]);
  function change(event: KeyboardEvent, index: number) {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    chosen = event.key === 'Home' ? 0 : event.key === 'End' ? projects.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : projects.length - 1)) % projects.length;
    document.getElementById('project-tab-' + chosen)?.focus();
  }
</script>
<section id="work" class="case-section">
  <div class="section-top"><div><span class="eyebrow">01 / PROJECT INDEX</span><h2>Different problems.<br/><em>Same curiosity.</em></h2></div><a class="text-link" href="https://github.com/ppsahu" target="_blank" rel="noreferrer">The full archive <ArrowUpRight size={16}/></a></div>
  <div class="case-explorer">
    <div class="case-index" role="tablist" aria-label="Project case studies" aria-orientation="vertical">
      {#each projects as item, i (item.id)}
        <button id={'project-tab-' + i} role="tab" aria-selected={chosen === i} aria-controls="project-stage" tabindex={chosen === i ? 0 : -1} onclick={() => chosen = i} onkeydown={event => change(event, i)}>
          <span class="case-number">0{i+1}</span><span class="case-name"><small>{item.category} / {item.id === 'chess' ? 'DATA EXPLORATION' : item.id === 'care' ? 'ORCHESTRATION' : 'APPLIED INTELLIGENCE'}</small><b>{item.title}</b><span>{item.stack.slice(0, 2).join(' + ')}</span></span><ArrowUpRight size={19}/>
        </button>
      {/each}
      <div class="index-foot"><Code2 size={15}/><span>Choose a project to open the notebook.<br/> Use ↑ ↓ to browse with your keyboard.</span></div>
    </div>
    <div class="case-stage" id="project-stage" role="tabpanel" tabindex="0" aria-labelledby={'project-tab-' + chosen}>
      {#key project.id}
        <div class="case-visual"><Art id={project.id}/><span class="case-stamp">FIELD NOTES / 0{chosen+1}</span></div>
        <div class="case-content"><div class="case-meta"><span>{project.kicker}</span><span>0{chosen+1} / 04</span></div><h3>{project.title}</h3><p>{project.description}</p>
          <div class="case-question"><span>THE CHALLENGE</span><p>{project.problem}</p></div>
          <div class="tags">{#each project.stack as item}<span>{item}</span>{/each}</div>
          <div class="case-actions"><button class="button primary" onclick={() => onOpen(project)}>Read case study <ArrowUpRight size={16}/></button><button class="case-lab" onclick={() => onLab(project)}>Trace the workflow <ArrowDown size={15}/></button></div>
        </div>
      {/key}
    </div>
  </div>
  <div class="work-caption"><span>04 INDEPENDENT BUILDS</span><span>Browser intelligence. Document retrieval. Data exploration. Workflow orchestration.</span></div>
</section>
<style>
  .case-explorer{display:grid;grid-template-columns:minmax(260px,.85fr) minmax(0,1.3fr);gap:32px;align-items:start}.case-index{position:sticky;top:32px;border-top:1px solid var(--line)}.case-index>button{display:flex;align-items:flex-start;gap:18px;width:100%;background:none;text-align:left;padding:26px 12px 26px 0;border-bottom:1px solid var(--line);color:var(--muted);transition:padding .25s,background .25s}.case-number{font-size:12px;line-height:1.5;padding-top:2px;min-width:20px;color:var(--accent)}.case-name{display:flex;flex-direction:column;gap:8px;min-width:0}.case-name small{font-size:8px;letter-spacing:1.3px;font-weight:500}.case-name b{font-family:'Clash Display',sans-serif;font-size:22px;line-height:1.2;font-weight:500;color:var(--ink)}.case-name>span{font-size:11px}.case-index>button>:global(svg){margin-left:auto;flex-shrink:0;margin-top:26px;color:var(--accent);opacity:.35}.case-index>button[aria-selected=true]{padding-left:15px;background:var(--panel2)}.case-index>button[aria-selected=true] .case-name small{color:var(--accent)}.case-index>button[aria-selected=true]>:global(svg){opacity:1}.index-foot{display:flex;gap:12px;align-items:start;font-size:10px;color:var(--muted);padding:24px 0;line-height:1.8}.index-foot :global(svg){color:var(--accent);margin-top:4px}.case-stage{border:1px solid var(--line);border-radius:3px;background:var(--panel);overflow:hidden;min-width:0;box-shadow:8px 8px 0 var(--panel2)}.case-visual{position:relative;overflow:hidden}.case-visual :global(.art){height:285px}.case-stamp{position:absolute;top:17px;right:17px;color:#e3e8f2;border:1px solid #ffffff35;font-size:8px;letter-spacing:1px;padding:4px 8px;background:#15203977}.case-content{padding:29px 30px;animation:case-enter .35s ease-out}.case-meta{display:flex;justify-content:space-between;gap:15px;font-size:8px;letter-spacing:1.1px;color:var(--accent)}.case-content h3{font-size:32px;font-weight:500;letter-spacing:-1px;margin:18px 0}.case-content>p{font-size:14px;line-height:1.9;margin:0}.case-question{border-left:2px solid var(--accent);padding-left:16px;margin:25px 0}.case-question>span{font-size:8px;letter-spacing:1.4px;color:var(--accent)}.case-question p{font-size:12px;line-height:1.8;margin:7px 0 0}.case-content .tags{margin:24px 0}.case-content .tags span{font-size:10px;border-radius:2px}.case-actions{display:flex;align-items:center;gap:20px;flex-wrap:wrap;padding-top:22px;border-top:1px solid var(--line)}.case-actions .button{border-radius:3px;font-size:12px;gap:13px}.case-lab{display:flex;gap:8px;align-items:center;color:var(--muted);background:none;font-size:11px;padding:8px 0}.work-caption{display:flex;justify-content:space-between;gap:25px;margin-top:33px;padding-top:17px;border-top:1px solid var(--line);font-size:9px;color:var(--muted)}.work-caption>span:first-child{letter-spacing:1.2px;white-space:nowrap}.work-caption>span:last-child{text-align:right}@keyframes case-enter{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
  @container(max-width:900px){.case-explorer{grid-template-columns:minmax(220px,.8fr) minmax(0,1.2fr);gap:24px}.case-name b{font-size:20px}.case-content{padding:25px}.case-content h3{font-size:28px}.case-visual :global(.art){height:260px}}
  @container(max-width:700px){.case-explorer{grid-template-columns:1fr;gap:24px}.case-index{position:static;display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--line)}.case-index>button{padding:16px!important;gap:10px;min-height:128px;border-right:1px solid var(--line)}.case-name{gap:7px}.case-name small{font-size:7px;letter-spacing:.6px}.case-name b{font-size:18px}.case-name>span{font-size:9px}.case-index>button>:global(svg){display:none}.case-number{font-size:10px;min-width:12px}.index-foot{grid-column:1/-1;padding:12px 16px;font-size:9px}.index-foot br{display:none}.case-visual :global(.art){height:280px}.case-stage{box-shadow:5px 5px 0 var(--panel2)}.case-content{padding:24px}.case-content h3{font-size:29px}.work-caption{font-size:8px}.work-caption>span:last-child{max-width:210px}.case-actions{gap:17px}.case-content>p{font-size:14px}}
  @media(prefers-reduced-motion:reduce){.case-index>button{transition:none}.case-content{animation:none}}
  :global(.paused) .case-content{animation:none}
</style>
