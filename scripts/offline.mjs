// Package the real reservation model and all six photos in a single file for slow connections.
import fs from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'

const js=stripTypeScriptTypes(fs.readFileSync('src/model.ts','utf8')).replaceAll(/^export /gm,'')
const html=fs.readFileSync('offline/template.html','utf8')
  .replace('/* MODEL */',()=>js)
  .replace(/PHOTO:([a-z]+)/g,(_,name)=>'data:image/jpeg;base64,'+fs.readFileSync('assets/'+name+'.jpg').toString('base64'))
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/Silk_Road_Kitchen.html',html)
console.log('Offline file ready, '+Math.round(Buffer.byteLength(html)/1024)+' KiB')
