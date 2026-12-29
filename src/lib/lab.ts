export type LabId = 'research' | 'chess' | 'knowledge' | 'care';
export type LabMode = 'normal' | 'edge';
export interface LabStage { name: string; service: string; detail: string; payload: string; }
export interface LabScenario {
  id: LabId; title: string; label: string; input: string; edgeInput: string;
  stages: LabStage[]; success: string; guardrail: string; edgeStage: number;
}
export const labScenarios: LabScenario[] = [
  { id: 'research', title: 'Research assistant', label: 'BROWSER → INTELLIGENCE',
    input: 'Selected passage: “Event-driven services exchange messages to coordinate work.”',
    edgeInput: 'No text selected in the browser.',
    stages: [
      { name: 'Capture', service: 'Chrome extension', detail: 'Keep the selected passage in context and choose a research action.', payload: '{ action: "summarize", selection: "Event-driven…" }' },
      { name: 'Validate', service: 'Spring Boot API', detail: 'Check that a usable passage exists before sending an AI request.', payload: '{ selectionPresent: true, action: "summarize" }' },
      { name: 'Generate', service: 'Gemini integration', detail: 'Pass the selected text and requested action to the language model.', payload: '{ context: "selected passage", task: "summarize" }' },
      { name: 'Present', service: 'Extension panel', detail: 'Return the response alongside the source passage, without a tab switch.', payload: '{ summary: "Services coordinate through events." }' }
    ], success: 'Services coordinate work by exchanging events.', guardrail: 'Select a passage first. An empty selection should never become an AI request.', edgeStage: 1 },
  { id: 'chess', title: 'Chess analytics', label: 'GAMES → PLAYING PATTERNS',
    input: 'Example archive: 12 games with opening, result, and piece-color metadata.', edgeInput: 'Example archive: no completed games available.',
    stages: [
      { name: 'Ingest', service: 'Chess.com archives', detail: 'Read archived games and preserve their PGN metadata.', payload: '{ source: "example archive", games: 12 }' },
      { name: 'Structure', service: 'Python + Pandas', detail: 'Turn game metadata into a consistent table of results and openings.', payload: '{ columns: ["opening", "result", "color"] }' },
      { name: 'Aggregate', service: 'Analysis pipeline', detail: 'Group games by opening and piece color to compare outcomes.', payload: '{ groupBy: ["opening", "color"], metric: "result" }' },
      { name: 'Explore', service: 'Dash + Plotly', detail: 'Make the resulting patterns available through visual exploration.', payload: '{ view: "opening distribution", sampleGames: 12 }' }
    ], success: 'Example archive structured and grouped. Opening and color comparisons are ready.', guardrail: 'There are no completed games to compare. Show an empty state rather than misleading charts.', edgeStage: 0 },
  { id: 'knowledge', title: 'Document Q&A', label: 'DOCUMENTS → CITED ANSWERS',
    input: 'Question: “How does this example guide describe service retries?”', edgeInput: 'Question: “What is next year’s revenue?” No relevant source passage exists.',
    stages: [
      { name: 'Prepare', service: 'Document ingestion', detail: 'Split source text into searchable chunks and retain source metadata.', payload: '{ document: "example-guide.pdf", metadata: "page + source" }' },
      { name: 'Retrieve', service: 'PostgreSQL + pgvector', detail: 'Find relevant context using semantic search and metadata filters.', payload: '{ query: "service retries", filter: "example-guide.pdf" }' },
      { name: 'Ground', service: 'LangChain workflow', detail: 'Provide retrieved passages as answer context; keep source attribution.', payload: '{ context: "retry passage", source: "example-guide.pdf · p. 4" }' },
      { name: 'Cite', service: 'FastAPI response', detail: 'Return a useful answer with a traceable reference to its source.', payload: '{ answer: "Use bounded retries.", citation: "p. 4" }' }
    ], success: 'The example guide recommends bounded retries. Source: example-guide.pdf · page 4.', guardrail: 'No supporting passage was found. Ask for a relevant document instead of inventing an answer.', edgeStage: 1 },
  { id: 'care', title: 'Care orchestration', label: 'REQUEST → COORDINATED CARE',
    input: 'Example request: find an eligible provider and reserve an available appointment.', edgeInput: 'Example request: reserve a slot that another request has already claimed.',
    stages: [
      { name: 'Interpret', service: 'Spring AI', detail: 'Translate a natural-language request into explicit search criteria.', payload: '{ intent: "find_provider", appointment: "example slot" }' },
      { name: 'Validate', service: 'Coverage + referral', detail: 'Check the requirements that must hold before booking can proceed.', payload: '{ coverage: "eligible", referral: "validated" }' },
      { name: 'Reserve', service: 'Booking transaction', detail: 'Treat availability as a concurrency constraint, not just a UI hint.', payload: '{ slot: "example-slot", precondition: "available" }' },
      { name: 'Coordinate', service: 'Event workflow', detail: 'Carry a confirmed booking into the downstream coordination flow.', payload: '{ event: "appointment.confirmed", slot: "example-slot" }' }
    ], success: 'Example appointment reserved. Confirmation can now move to the coordination flow.', guardrail: 'Slot already claimed. Stop the booking and offer another appointment to avoid a duplicate.', edgeStage: 2 }
];
export function terminalStage(scenario: LabScenario, mode: LabMode): number {
  return mode === 'edge' ? scenario.edgeStage : scenario.stages.length - 1;
}
export function scenarioResult(scenario: LabScenario, mode: LabMode): string {
  return mode === 'edge' ? scenario.guardrail : scenario.success;
}
