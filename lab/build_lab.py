import sys
def build(s,avatar,tail):
    def cut(a,b):
        i=s.index(a);j=s.index(b,i);return s[i:j]
    rig=cut('/* ---------- postavička: kinematika','/* ---------- stav')
    old=cut('/* ---------- kreslení ----------','const RM=')
    css=cut(':root{color-scheme','*{box-sizing')
    figcss=cut('/* figure */','@media(max-width:860px)')
    gcss=cut('.g-A{','\n.hero-txt')
    return f'''<!DOCTYPE html>
<html lang="cs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hejbánek – laboratoř postavičky</title>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Nunito:wght@600;700&display=swap" rel="stylesheet">
<style>
{css}*{{box-sizing:border-box;min-width:0}}
body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 Nunito,system-ui,sans-serif;padding:16px max(3vw,14px) 40px}}
h1,h2{{font-family:"Baloo 2",sans-serif;line-height:1.05;margin:0 0 8px}}h1{{font-size:clamp(30px,5vw,44px)}}
{gcss}
.pilot{{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:14px;margin:14px 0 26px}}
.pane{{position:relative;border-radius:22px;overflow:hidden;min-height:320px}}.pane svg{{position:absolute;inset:0;width:100%;height:100%}}
.ctl{{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:10px;font-weight:700}}
.ctl button{{min-height:44px;padding:8px 18px;border-radius:14px;background:var(--ink);color:var(--bg);border:0;font:inherit;font-weight:800}}
#phase{{position:absolute;top:14px;left:14px;background:rgba(0,0,0,.25);color:#fff;font-weight:800;padding:5px 14px;border-radius:999px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}}
.cell{{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:6px;align-items:end}}.cell .pane{{min-height:190px}}.cell .small{{min-height:100px}}.cell b{{grid-column:1/-1}}
.muted{{color:var(--soft)}}
{figcss}
@media(max-width:700px){{.pilot{{grid-template-columns:minmax(0,1fr)}}}}
</style></head><body>
<h1>Hejbánek – laboratoř postavičky</h1>
<p class="muted">Fáze 2b: trup se ohýbá (hrudník, pás a pánev zvlášť), končetiny jsou zúžené tvary se svaly, jemnější obličej. Kostra a pózy beze změny. Velký obrázek = nová postava, malý = stará tyčková. Appka se zatím nemění.</p>
<h2 id="h2p">Pilot: vstávání ze židle</h2>
<div class="pilot"><div class="pane g-B" style="min-height:min(60vh,520px)"><svg class="fg" id="pilot"></svg><div id="phase"></div></div>
<div><div class="pane g-B small" style="min-height:200px"><svg class="fg" id="pilotOld"></svg></div>
<div class="ctl"><button id="pp">⏸ Pauza</button><label>Rychlost <span id="spdv">1×</span><br><input id="spd" type="range" min="0.25" max="2" step="0.25" value="1"></label></div></div></div>
<h2>Základní pózy</h2>
<div class="grid" id="grid"></div>
<script>
{{
{rig}
{old}
{avatar}
{tail}
}}
</script></body></html>'''
if __name__=='__main__':
    out=build(open('index.html').read(),open('avatar.js').read(),open('lab_tail.js').read())
    open('lab.html','w').write(out)
