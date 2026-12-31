"""Icone e arte de destaque originais (Pillow). python3 gerar_arte.py"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter
A=Path(__file__).parent; S=4
FUNDO=(6,5,11)

def cena(n=1024):
    """predio escuro, janela acesa com gato; desenhado em 1024, transparente em volta"""
    im=Image.new('RGBA',(n,n),(0,0,0,0)); d=ImageDraw.Draw(im)
    d.polygon([(232,270),(512,130),(792,270)],fill=(78,58,122))
    d.rectangle((262,268,762,890),fill=(45,33,76))
    for y in (330,):
        for x in (320,462,604): d.rounded_rectangle((x,y,x+100,y+110),18,fill=(20,15,36))
    brilho=Image.new('RGBA',(n,n),(0,0,0,0))
    ImageDraw.Draw(brilho).ellipse((290,450,734,894),fill=(255,211,107,150))
    im.alpha_composite(brilho.filter(ImageFilter.GaussianBlur(45))); d=ImageDraw.Draw(im)
    d.ellipse((332,492,692,852),fill=(255,211,107))
    g=(20,13,32)
    d.polygon([(402,640),(414,532),(492,596)],fill=g); d.polygon([(622,640),(610,532),(532,596)],fill=g)
    d.ellipse((394,572,630,780),fill=g)
    d.chord((388,720,636,920),180,360,fill=g)
    for x in (462,562):
        d.ellipse((x-31,645,x+31,697),fill=(190,255,140)); d.ellipse((x-7,648,x+7,694),fill=g)
    d.polygon([(496,715),(528,715),(512,732)],fill=(255,150,170))
    return im

def salvar(im,p): p.parent.mkdir(parents=True,exist_ok=True); im.save(p)

c=cena()
frente=Image.new('RGBA',(432,432),(0,0,0,0)); m=c.resize((340,340),Image.LANCZOS); frente.alpha_composite(m,(46,46))
salvar(frente,A/'res/mipmap-xxxhdpi/ic_frente.png')
ic=Image.new('RGBA',(1024,1024),FUNDO+(255,)); ic.alpha_composite(c)
for dens,t in (('mdpi',48),('hdpi',72),('xhdpi',96),('xxhdpi',144),('xxxhdpi',192)):
    salvar(ic.resize((t,t),Image.LANCZOS),A/f'res/mipmap-{dens}/ic_launcher.png')
salvar(ic.resize((512,512),Image.LANCZOS),A/'loja/icone-512.png')

f=Image.new('RGBA',(1024,500),FUNDO+(255,))
l=Image.new('RGBA',f.size,(0,0,0,0)); ImageDraw.Draw(l).ellipse((-60,-40,520,540),fill=(74,59,106,200))
f.alpha_composite(l.filter(ImageFilter.GaussianBlur(90)))
f.alpha_composite(c.resize((500,500),Image.LANCZOS),(-20,0))
d=ImageDraw.Draw(f)
fonte=lambda t:ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',t)
d.text((460,120),'Prédio',font=fonte(92),fill=(201,166,255))
d.text((460,220),'Assombrado',font=fonte(78),fill=(201,166,255))
d.text((464,345),'Ache os gatos no escuro.',font=fonte(34),fill=(255,211,107))
f.convert('RGB').save(A/'loja/destaque-1024x500.png')
