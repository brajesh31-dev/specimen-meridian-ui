import { access, cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const dir=resolve('dist');
const revision=process.env.GITHUB_SHA??'local';
if(!/^(?:local|[a-f0-9]{40})$/.test(revision))throw Error('Invalid build revision');
await rm(dir,{recursive:true,force:true});
await mkdir(dir,{recursive:true});
const required=['index.html','studio.css','components','README.md','LICENSE'];
const optional=['gallery.js','sitemap.xml','robots.txt','art','docs','SECURITY.md','SUPPORT.md','CONTRIBUTING.md','MAINTAINERS.md','CODE_OF_CONDUCT.md','CHANGELOG.md','TEMPLATE.md','llms.txt','llm.txt'];
const exists=async name=>{try{await access(name);return true;}catch(error){if(error.code==='ENOENT')return false;throw error;}};
for (const name of required) if (!await exists(name)) throw Error(`Missing required static input: ${name}`);
for (const name of [...required,...optional]) if(await exists(name)) await cp(name,resolve(dir,name),{
  recursive:true,filter:path=>!/(?:^|\/)test(?:\/|$)|\.test\.js$|\.d\.ts$/.test(path),
});
await writeFile(resolve(dir,'revision.txt'),revision+'\n');
await writeFile(resolve(dir,'.nojekyll'),'');
