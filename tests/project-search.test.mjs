import {test} from 'node:test';
import assert from 'node:assert/strict';
import {filterProjects} from '../src/lib/projectSearch.ts';
const fixtures=[
 {id:'a',title:'Research assistant',category:'AI',description:'In-browser summaries',stack:['Java','Spring Boot']},
 {id:'b',title:'Chess analysis',category:'Analytics',description:'Archive exploration',stack:['Python','Pandas']},
 {id:'c',title:'Care coordination',category:'Systems',description:'Appointment workflows',stack:['Java','Spring AI']}
];
test('search accepts whitespace, mixed case, and matches technology',()=>{
 assert.deepEqual(filterProjects(fixtures,'  JAVA   spring  ','All').map(p=>p.id),['a','c']);
 assert.deepEqual(filterProjects(fixtures,'pandas','Analytics').map(p=>p.id),['b']);
});
test('category and all query words must match the same project',()=>{
 assert.deepEqual(filterProjects(fixtures,'Java','AI').map(p=>p.id),['a']);
 assert.equal(filterProjects(fixtures,'Java pandas','All').length,0);
 assert.equal(filterProjects(fixtures,'Python','Systems').length,0);
});
test('empty queries preserve original ordering without mutating input',()=>{
 const ids=fixtures.map(p=>p.id);
 assert.deepEqual(filterProjects(fixtures,'  ','All').map(p=>p.id),ids);
 filterProjects(fixtures,'Java','All');
 assert.deepEqual(fixtures.map(p=>p.id),ids);
});
