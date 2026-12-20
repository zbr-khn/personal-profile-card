const fs=require('fs')
const js=require('esbuild').buildSync({entryPoints:['main.tsx'],bundle:true,minify:true,jsx:'automatic',write:false,loader:{'.webp':'dataurl','.pdf':'dataurl'},define:{'process.env.NODE_ENV':'"production"'}}).outputFiles[0].text
const css=['tailwind.css','fonts.css','profile.css'].map(file=>fs.readFileSync(file,'utf8')).join('\n')
fs.writeFileSync('../index.html',`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Zubair Ahmed Khan | Software Developer</title>
<script>try{document.documentElement.dataset.theme=localStorage.getItem('profile-theme')||'light'}catch{}</script>
<style>${css}</style></head>
<body><div id="root"></div><script>${js.replaceAll('</script','<\\/script')}</script></body></html>`)
