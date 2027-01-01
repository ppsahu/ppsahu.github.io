import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
const html=readFileSync('dist/index.html','utf8');
test('prerendered HTML contains the complete portfolio before JavaScript',()=>{
 for(const text of ['Systems thinking.','AI Research Assistant','Chess Analysis Engine','AI Knowledge Assistant','Care Access Orchestration','Optimum InfoSystem Pvt. Ltd.','SRM University, Chennai','California State University, Fullerton'])assert.ok(html.includes(text),text);
 for(const id of ['work','experience','toolkit','education','contact','lab'])assert.ok(html.includes(`id="${id}"`));
});
test('resume and university logos survive static export unchanged',()=>{
 for(const asset of ['resume.pdf','favicon.svg','universities/csuf.png','universities/srm-chennai.webp'])assert.deepEqual(readFileSync(join('dist',asset)),readFileSync(join('public',asset)));
 assert.equal((html.match(/resume\.pdf\?v=32279197bdc0/g)||[]).length,2);
});
test('static HTML references existing local scripts and styles',()=>{
 for(const match of html.matchAll(/(?:src|href)="([^"?#]+)(?:\?[^"#]*)?"/g)){
  const url=match[1];if(url.startsWith('http')||url.startsWith('mailto:'))continue;
  const relative=url.replace(/^\.\//,'').replace(/^\//,'');if(!relative)continue;
  assert.ok(existsSync(join('dist',relative)),url);
 }
});
test('React runtime is removed from production dependencies',()=>{
 const pkg=JSON.parse(readFileSync('package.json','utf8'));
 for(const name of ['react','react-dom','lucide-react'])assert.ok(!pkg.dependencies?.[name]);
 assert.ok(pkg.devDependencies['@sveltejs/kit']);
});
test('fonts are hosted locally with valid WOFF2 assets and licenses',()=>{
 for(const name of ['manrope','space-grotesk']){
  const font=readFileSync(`dist/fonts/${name}.woff2`);
  assert.equal(font.subarray(0,4).toString(),'wOF2');
  assert.match(readFileSync(`dist/fonts/${name}-OFL.txt`,'utf8'),/SIL OPEN FONT LICENSE/i);
  assert.ok(html.includes(`/fonts/${name}.woff2`));
 }
 assert.ok(!html.includes('fonts.googleapis.com'));
 assert.ok(!html.includes('fontshare.com'));
});
