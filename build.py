from pathlib import Path
d=Path(__file__).parent;s=d/'src'
order=['base','niveis','historia','gameplay','sistemas','ui_audio','memoria','arte','puzzles','main']
html=(s/'pagina.html').read_text().replace('/*CSS*/',(s/'estilo.css').read_text().rstrip()).replace('/*JS*/',''.join((s/f'{n}.js').read_text() for n in order).rstrip())
(d/'index.html').write_text(html)
