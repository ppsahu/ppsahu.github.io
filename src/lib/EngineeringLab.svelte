<script lang="ts">
  import { onDestroy, untrack } from 'svelte';
  import { ArrowRight, Check, ChevronRight, CircleAlert, Code2, Play, RotateCcw, Terminal } from '@lucide/svelte';
  import { labScenarios, scenarioResult, terminalStage, type LabMode } from './lab';
  let { paused = false, projectId = $bindable('research') }: { paused?: boolean; projectId?: string } = $props();
  const chosen = $derived(Math.max(0, labScenarios.findIndex(item => item.id === projectId)));
  let mode = $state<LabMode>('normal');
  let stage = $state(-1);
  let inspecting = $state(0);
  let running = $state(false);
  let finished = $state(false);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const scenario = $derived(labScenarios[chosen]);
  const inspected = $derived(scenario.stages[inspecting]);
  const input = $derived(mode === 'normal' ? scenario.input : scenario.edgeInput);
  function reset() { clearTimeout(timer); running = false; finished = false; stage = -1; inspecting = 0; }
  function choose(index: number) { reset(); projectId = labScenarios[index].id; }
  function changeMode(next: LabMode) { reset(); mode = next; }
  function complete() { stage = terminalStage(scenario, mode); inspecting = stage; running = false; finished = true; }
  function advance() {
    stage += 1; inspecting = stage;
    if (stage >= terminalStage(scenario, mode)) { running = false; finished = true; }
    else timer = setTimeout(advance, 900);
  }
  function run() {
    reset();
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) { complete(); return; }
    running = true; advance();
  }
  $effect(() => { if (paused && running) { clearTimeout(timer); complete(); } });
  $effect(() => { projectId; untrack(reset); });
  onDestroy(() => clearTimeout(timer));
</script>
<section id="lab" class="lab-section">
  <div class="section-top">
    <div><span class="eyebrow">INTERACTIVE / ENGINEERING LAB</span><h2>Don’t just read it.<br/><em>Trace the decisions.</em></h2></div>
    <p class="section-note">Four project-inspired walkthroughs.<br/>Explore the happy path. Then break it.</p>
  </div>
  <div class="lab-shell">
    <div class="lab-chrome"><span class="window-dots"><i></i><i></i><i></i></span><span>pratyush / engineering-lab</span><span class="demo-badge">ILLUSTRATIVE DEMO</span></div>
    <div class="lab-tabs" aria-label="Choose a project walkthrough">
      {#each labScenarios as item, i}
        <button aria-pressed={chosen === i} onclick={() => choose(i)}><span>0{i + 1}</span>{item.title}<ArrowRight size={14}/></button>
      {/each}
    </div>
    <div class="lab-workspace">
      <aside class="lab-input">
        <span class="lab-overline">01 / SET THE SCENARIO</span><h3>{scenario.title}</h3>
        <div class="lab-modes"><button aria-pressed={mode === 'normal'} onclick={() => changeMode('normal')}>Happy path</button><button aria-pressed={mode === 'edge'} onclick={() => changeMode('edge')}>Edge case</button></div>
        <div class="input-example"><span>EXAMPLE INPUT</span><p>{input}</p></div>
        <button class="run-button" onclick={run} disabled={running}>{#if running}<span class="run-spinner"></span>Tracing workflow…{:else if finished}<RotateCcw size={15}/> Replay scenario{:else}<Play size={15}/> Run scenario{/if}</button>
        <p class="lab-disclaimer">A local, scripted walkthrough of the architecture. No live API calls or production data.</p>
      </aside>
      <div class="lab-flow">
        <div class="lab-flow-heading"><span class="lab-overline">02 / FOLLOW THE SIGNAL</span><span>{scenario.label}</span></div>
        <div class="stage-list">
          {#each scenario.stages as item, i}
            <button class={{reached: i <= stage, inspecting: inspecting === i, stopped: finished && mode === 'edge' && i === stage}} aria-pressed={inspecting === i} onclick={() => inspecting = i}>
              <span class="stage-number">{#if finished && mode === 'edge' && i === stage}<CircleAlert size={16}/>{:else if i <= stage}<Check size={16}/>{:else}0{i+1}{/if}</span>
              <span><b>{item.name}</b><small>{item.service}</small></span><ChevronRight size={16}/>
            </button>
          {/each}
        </div>
        <div class={["lab-result", {guardrail: finished && mode === 'edge'}]} aria-live="polite">
          {#if finished}<span>{mode === 'edge' ? 'GUARDRAIL ACTIVATED' : 'WORKFLOW COMPLETE'}</span><p>{scenarioResult(scenario, mode)}</p>
          {:else}<span>{running ? 'TRACING THE WORKFLOW' : 'READY WHEN YOU ARE'}</span><p>{running ? 'Follow each stage as the request moves through the system.' : 'Run a scenario, or select any stage to inspect its responsibility.'}</p>{/if}
        </div>
      </div>
      <aside class="lab-detail">
        <span class="lab-overline">03 / INSPECT THE CONTRACT</span>
        <div class="detail-title"><Code2 size={18}/><h3>{inspected.name}</h3><span>0{inspecting+1}</span></div>
        <p>{inspected.detail}</p>
        <div class="payload"><span><Terminal size={12}/> EXAMPLE CONTRACT</span><pre><code>{mode === 'edge' && finished && inspecting === stage ? '{ status: "stopped", reason: "precondition not met" }' : inspected.payload}</code></pre></div>
        <div class="design-note"><span>THE ENGINEERING QUESTION</span><p>{mode === 'edge' ? 'What must be true before the next step can safely happen?' : 'How does each stage give the next one exactly what it needs?'}</p></div>
      </aside>
    </div>
    <div class="lab-bottom"><span><i></i> CLIENT-SIDE SANDBOX</span><span>Explicit inputs. Visible decisions. Traceable outcomes.</span></div>
  </div>
</section>
<style>
  .lab-section{padding-top:110px}.lab-shell{container-type:inline-size;--lab-bg:#151a2a;--lab-panel:#1b2234;--lab-line:#ffffff13;--lab-text:#e6eaf6;--lab-muted:#a4aec7;background:var(--lab-bg);color:var(--lab-text);border:1px solid #ffffff1f;border-radius:22px;box-shadow:0 28px 80px #27325820;overflow:hidden}
  .lab-chrome{display:flex;align-items:center;gap:15px;padding:17px 23px;background:#ffffff03;border-bottom:1px solid var(--lab-line);font-size:12px;color:var(--lab-muted);letter-spacing:.6px}.window-dots{display:flex;gap:5px}.window-dots i{width:7px;height:7px;background:#54607a;border-radius:50%}.window-dots i:first-child{background:#d58c91}.window-dots i:nth-child(2){background:#dcc088}.window-dots i:last-child{background:#8ebca8}.demo-badge{margin-left:auto;border:1px solid #a1b3df33;border-radius:4px;padding:2px 7px;font-size:10px}
  .lab-tabs{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid var(--lab-line)}.lab-tabs button{display:flex;align-items:center;gap:10px;padding:20px 18px;background:transparent;border-right:1px solid var(--lab-line);color:var(--lab-muted);font-size:13px;text-align:left;position:relative}.lab-tabs button>span{font-size:11px;color:#8593b1}.lab-tabs button :global(svg){margin-left:auto;opacity:.4}.lab-tabs button[aria-pressed=true]{background:#b5a0ff0e;color:#e0d8ff}.lab-tabs button[aria-pressed=true]:after{content:'';height:2px;position:absolute;bottom:0;left:0;right:0;background:linear-gradient(90deg,#a99afa,#87d8cd)}
  .lab-workspace{display:grid;grid-template-columns:.95fr 1.1fr 1fr;min-height:455px}.lab-input,.lab-flow,.lab-detail{padding:27px 23px;min-width:0}.lab-input,.lab-flow{border-right:1px solid var(--lab-line)}.lab-overline{font-size:10px;letter-spacing:1.6px;color:#8c9bb9;font-weight:600}.lab-input h3{font-size:23px;letter-spacing:-.5px;margin:20px 0}.lab-modes{display:flex;gap:5px;border:1px solid var(--lab-line);padding:4px;border-radius:8px}.lab-modes button{flex:1;background:transparent;color:var(--lab-muted);font-size:12px;padding:8px;border-radius:5px}.lab-modes button[aria-pressed=true]{background:#e0d8ff;color:#2e254c}.input-example{background:#0c102064;border:1px solid var(--lab-line);border-radius:10px;padding:15px;margin:18px 0}.input-example>span{font-size:10px;letter-spacing:1.2px;color:#8c9bb9}.input-example p{color:#c8d0e3;font-size:13px;line-height:1.8;margin:9px 0 0;min-height:88px}.run-button{display:flex;gap:9px;align-items:center;justify-content:center;background:#a9dfd0;color:#172e2a;font-size:13px;font-weight:600;border-radius:7px;padding:12px;width:100%}.run-button:disabled{opacity:.65}.lab-disclaimer{font-size:12px;color:#8c9bb9;line-height:1.7;margin:16px 0 0}.lab-flow-heading{display:flex;gap:12px;flex-direction:column}.lab-flow-heading>span:last-child{font-size:10px;color:#b9c6e3;letter-spacing:1px}.stage-list{display:flex;flex-direction:column;gap:9px;margin:20px 0}.stage-list button{position:relative;display:flex;align-items:center;gap:12px;width:100%;background:#ffffff03;border:1px solid #ffffff10;border-radius:9px;padding:10px;color:#b5bfd6;text-align:left;transition:border-color .3s,background .3s}.stage-list button:not(:last-child):after{content:'';position:absolute;top:100%;height:10px;left:27px;border-left:1px solid #7886a666}.stage-number{display:grid;place-items:center;width:32px;height:32px;border-radius:7px;background:#ffffff05;color:#8d9bb8;font-size:12px;flex-shrink:0}.stage-list b{display:block;font-size:13px;font-weight:500}.stage-list small{font-size:12px;color:#8c9bb9;display:block}.stage-list button>:global(svg){margin-left:auto;opacity:.4}.stage-list button.inspecting{border-color:#a99afa70;background:#a99afa0a}.stage-list button.reached .stage-number{background:#a9dfd01a;color:#a9dfd0}.stage-list button.stopped{border-color:#e4bb7a80}.stage-list button.stopped .stage-number{color:#e4bb7a;background:#e4bb7a14}.lab-result{border-top:1px solid var(--lab-line);padding-top:15px}.lab-result>span{font-size:10px;letter-spacing:1.4px;color:#a9dfd0}.lab-result p{font-size:12px;color:#aebbd4;line-height:1.7;margin:8px 0 0}.lab-result.guardrail>span{color:#e4bb7a}.detail-title{display:flex;gap:10px;align-items:center;margin:24px 0 14px;color:#c6b9ff}.detail-title h3{font-size:22px;margin:0}.detail-title>span{font-size:12px;color:#71819f;margin-left:auto}.lab-detail>p{font-size:13px;line-height:1.9;color:#afbad1;min-height:91px}.payload{background:#0d1220;border:1px solid var(--lab-line);border-radius:10px;padding:15px;margin:22px 0}.payload>span{display:flex;gap:7px;align-items:center;font-size:10px;letter-spacing:1px;color:#8091b3}.payload pre{white-space:pre-wrap;overflow-wrap:anywhere;margin:15px 0 0;color:#b9dfd6;font-size:12px;line-height:1.9}.design-note>span{font-size:10px;letter-spacing:1.2px;color:#b6a4e1}.design-note p{font-size:13px;line-height:1.7;color:#aebbd4;margin:9px 0}.lab-bottom{display:flex;justify-content:space-between;gap:15px;padding:14px 23px;border-top:1px solid var(--lab-line);font-size:11px;color:#8494b4}.lab-bottom>span:first-child{display:flex;align-items:center;gap:7px;letter-spacing:1px}.lab-bottom i{height:5px;width:5px;border-radius:50%;background:#a9dfd0}.run-spinner{width:13px;height:13px;border:2px solid #172e2a44;border-top-color:#172e2a;border-radius:50%;animation:lab-spin .7s linear infinite}@keyframes lab-spin{to{rotate:360deg}}
  @container(max-width:880px){.lab-workspace{grid-template-columns:1fr 1.15fr}.lab-detail{grid-column:1/-1;border-top:1px solid var(--lab-line);display:grid;grid-template-columns:1fr 1fr;gap:10px 25px}.lab-detail>.lab-overline{grid-column:1/-1}.detail-title{margin:10px 0}.lab-detail>p{min-height:0;margin:0}.payload{grid-column:2;grid-row:2/5;margin:5px 0}.design-note{grid-column:1}.lab-tabs button{font-size:12px;padding:17px 13px}.lab-tabs button :global(svg){display:none}}
  @container(max-width:600px){.lab-section{padding-top:75px}.lab-chrome{padding:14px;gap:9px;font-size:10px}.demo-badge{font-size:10px}.lab-tabs{grid-template-columns:1fr 1fr}.lab-tabs button{font-size:12px;padding:14px;border-bottom:1px solid var(--lab-line)}.lab-workspace{grid-template-columns:1fr}.lab-input,.lab-flow,.lab-detail{padding:22px;border-right:0}.lab-input{border-bottom:1px solid var(--lab-line)}.input-example p{min-height:0}.lab-input h3{margin:12px 0}.lab-detail{grid-column:auto;display:block}.lab-detail>p{margin:15px 0}.payload{margin:20px 0}.lab-bottom{font-size:10px;padding:14px 18px}.lab-bottom>span:last-child{display:none}}
  @media(prefers-reduced-motion:reduce){.stage-list button{transition:none}.run-spinner{animation:none}}
</style>
