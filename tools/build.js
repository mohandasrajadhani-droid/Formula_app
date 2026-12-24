// Builds www/ (the finished app) from src/. Run: npm run build
const fs=require('fs'),path=require('path'),crypto=require('crypto'),R=path.join(__dirname,'..'),W=R+'/www',N=R+'/node_modules';
fs.rmSync(W,{recursive:true,force:true});for(const d of['','/js','/content','/fonts','/icons','/vendor/fonts'])fs.mkdirSync(W+d,{recursive:true});
const cp=(a,b)=>fs.copyFileSync(a,W+'/'+b);
for(const f of['index.html','app.css','manifest.webmanifest'])cp(R+'/src/'+f,f);
for(const f of fs.readdirSync(R+'/src/js'))if(!f.endsWith('.src.js'))cp(R+'/src/js/'+f,'js/'+f);
for(const f of fs.readdirSync(R+'/src/content'))cp(R+'/src/content/'+f,'content/'+f);
for(const f of fs.readdirSync(R+'/src/icons'))cp(R+'/src/icons/'+f,'icons/'+f);
cp(N+'/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2','fonts/outfit.woff2');
cp(N+'/katex/dist/katex.min.js','vendor/katex.min.js');cp(N+'/katex/dist/contrib/mhchem.min.js','vendor/mhchem.min.js');
fs.writeFileSync(W+'/vendor/katex.min.css',fs.readFileSync(N+'/katex/dist/katex.min.css','utf8').replace(/,url\([^)]*\.(woff|ttf)\) format\("[^"]*"\)/g,''));
for(const f of fs.readdirSync(N+'/katex/dist/fonts'))if(f.endsWith('.woff2'))cp(N+'/katex/dist/fonts/'+f,'vendor/fonts/'+f);
require('esbuild').buildSync({entryPoints:[R+'/src/js/native.src.js'],bundle:true,format:'iife',target:'es2020',outfile:W+'/js/native.js'});
const list=fs.readdirSync(W,{recursive:true}).map(f=>f.replace(/\\/g,'/')).filter(f=>fs.statSync(W+'/'+f).isFile()).sort(),h=crypto.createHash('sha256');
for(const f of list)h.update(f).update(fs.readFileSync(W+'/'+f));
fs.writeFileSync(W+'/sw.js',fs.readFileSync(R+'/src/sw.template.js','utf8').replace('__HASH__',h.digest('hex').slice(0,12)).replace('__FILES__',JSON.stringify(['./',...list.filter(f=>f!=='index.html')])));
console.log('Built www with',list.length+1,'files');
