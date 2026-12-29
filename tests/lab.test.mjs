import {test} from 'node:test';
import assert from 'node:assert/strict';
import {labScenarios, terminalStage, scenarioResult} from '../src/lib/lab.ts';

test('every project has a complete happy path and an earlier guardrail', () => {
  assert.equal(new Set(labScenarios.map(s => s.id)).size, 4);
  for (const scenario of labScenarios) {
    assert.equal(terminalStage(scenario, 'normal'), scenario.stages.length - 1);
    assert.ok(terminalStage(scenario, 'edge') >= 0);
    assert.ok(terminalStage(scenario, 'edge') < terminalStage(scenario, 'normal'));
    assert.notEqual(scenarioResult(scenario, 'normal'), scenarioResult(scenario, 'edge'));
  }
});
test('duplicate appointment stops at reservation before coordination', () => {
  const care = labScenarios.find(s => s.id === 'care');
  assert.equal(care.stages[terminalStage(care, 'edge')].name, 'Reserve');
  assert.match(scenarioResult(care, 'edge'), /avoid a duplicate/);
});
test('unsupported questions stop at retrieval instead of generating an answer', () => {
  const knowledge = labScenarios.find(s => s.id === 'knowledge');
  assert.equal(knowledge.stages[terminalStage(knowledge, 'edge')].name, 'Retrieve');
  assert.match(scenarioResult(knowledge, 'edge'), /instead of inventing/);
});
