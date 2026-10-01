"""Structural redraws identified during contact-sheet review, not extra variants."""
import math

def refine(d,im,f):
 from art import Art
 family,i=d['family'],d['index'];a=Art(*im.size);a.im=im;a.d=__import__('PIL.ImageDraw',fromlist=['Draw']).Draw(im)
 def fresh(w=None,h=None):return Art(w or im.width,h or im.height)
 if family=='fruit':
  if i==9:
   a=fresh();a.oval((1,3,14,15),'leaf');a.oval((2,4,13,14),'gold');a.oval((5,6,10,12),'paper');
   for x,y in [(6,7),(8,8),(6,10),(9,11)]:a.dot(x,y,'wood')
   a.line([(3,6),(3,11)],'light')
  elif i==15:
   a=fresh();a.oval((1,4,10,14),'clay');a.oval((7,5,15,14),'light');a.oval((9,7,13,12),'dark');a.line([(10,8),(12,10)],'wood');a.leaf(6,5,4,-3)
  elif i==19:
   a=fresh();a.line([(6,6),(7,1),(12,2)],'green');
   for x,y in [(5,5),(8,5),(4,8),(7,8),(9,8),(5,11),(8,11),(6,14)]:a.oval((x-1,y-1,x+1,y+1),'purple');a.dot(x,y-1,'clay')
  elif i==22:
   a=fresh();
   for x,y in [(3,4),(8,6)]:
    for k in range(3):a.oval((x+k,y+k*3,x+4+k,y+4+k*3),'clay');a.line([(x+1+k,y+1+k*3),(x+2+k,y+1+k*3)],'light')
   a.line([(4,4),(6,1)],'wood');a.line([(9,7),(13,3)],'wood')
  elif i==11:
   a=fresh()
   for n in range(3):
    pts=[(5+n*2,3),(3+n*2,7),(4+n*2,11),(7+n*2,13),(11+n,11)];a.line(pts,'ink',4);a.line(pts,'gold',2)
   a.rect((7,2,10,4),'wood')
 elif family=='vegetable':
  if i==2:
   a=fresh();a.oval((3,6,12,13),'red');a.line([(8,12),(7,15)],'dark');
   for x,y in [(3,1),(8,0),(13,2)]:a.line([(8,7),(x,y)],'red');a.leaf(x,y+3,2,-3,'deep')
   a.line([(5,8),(5,10)],'clay')
  elif i==9:
   a=fresh();a.oval((5,2,10,9),'leaf');a.rect((6,6,9,11),'leaf',None);a.oval((2,8,13,15),'leaf');a.line([(5,10),(4,12)],'light');a.line([(8,3),(8,0)],'wood')
  elif i==19:
   a=fresh();a.poly([(6,14),(7,8),(10,7),(10,15)],'leaf');
   for x,y in [(1,4),(6,1),(10,5),(5,6)]:a.oval((x,y,x+5,y+5),'deep');a.line([(x+1,y+1),(x+3,y+1)],'green')
  elif i==24:
   a=fresh();a.poly([(1,11),(3,6),(9,3),(14,4),(15,7),(11,11),(5,14),(2,14)],'dark');a.line([(3,10),(6,7),(10,6)],'clay');a.line([(12,4),(14,2)],'wood');a.dot(7,10,'light')
 elif family=='food':
  if i==7:
   a=fresh();a.shadow(12,21,20);a.oval((1,9,22,21),'paper');a.oval((4,11,19,17),'purple');a.line([(6,13),(10,12),(14,15),(18,14)],'gold');a.leaf(8,14,3,-2,'green');a.line([(20,16),(23,8)],'wood',2)
  elif i==8:
   a=fresh();a.shadow(12,21,20);a.oval((2,11,22,22),'wood');a.oval((3,8,21,17),'green')
   for x,y in [(5,11),(8,13),(12,10),(17,12),(15,15)]:a.rect((x,y,x+1,y+1),'red',None)
   for x,y in [(7,10),(11,14),(18,10)]:a.line([(x,y),(x+2,y)],'paper')
   a.poly([(17,9),(22,6),(22,10)],'gold')
  elif i==9:
   a=fresh();a.pot(12,22,13,12,1,'teal');a.oval((7,11,16,14),'white');a.line([(15,13),(20,4)],'wood',2);a.dot(9,11,'light')
  elif i==10:
   a=fresh();a.oval((1,12,22,22),'paper');a.oval((3,13,20,20),'gold')
   for x,y in [(6,15),(13,14),(17,18),(9,19)]:a.oval((x-2,y-2,x+2,y+2),'white');a.dot(x+1,y,'green')
  elif i in (16,17):
   a=fresh();a.rect((6,4,18,7),'wood');a.poly([(7,8),(17,8),(20,11),(20,22),(4,22),(4,11)],'teal');a.line([(6,12),(6,19)],'light')
   if i==16:
    for x,y in [(10,13),(15,18)]:a.oval((x-3,y-3,x+3,y+3),'gold');a.line([(x,y-2),(x,y+2)],'paper');a.line([(x-2,y),(x+2,y)],'paper')
   else:
    for x,y in [(8,12),(13,15),(17,11)]:a.line([(x,y),(x-1,y+7)],'leaf',3);a.dot(x,y+3,'deep')
  elif i==20:
   a=fresh();a.rect((9,3,14,6),'wood');a.rect((8,7,15,22),'blue');a.line([(10,9),(10,19)],'paper')
   for x,y in [(10,15),(13,17),(11,19)]:a.line([(x,y),(x+1,y+2)],'red')
 elif family=='kitchen' and i==1:
  a=fresh();a.line([(7,6),(7,14)],'wood');a.oval((4,1,10,7),'metal');a.line([(6,3),(6,5)],'ink');a.line([(8,3),(8,5)],'ink')
 elif family=='bakery':
  if i in (3,17):
   a=fresh();a.shadow(12,21,18)
   if i==3:
    for y in range(5,20,4):a.oval((4,y-2,13,y+4),'gold');a.oval((10,y,19,y+5),'gold');a.line([(6,y),(10,y-1)],'light');a.line([(13,y+2),(17,y+1)],'light')
   else:
    for x in (4,9,14,19):a.line([(x,5),(x-1,20)],'ink',4);a.line([(x,5),(x-1,20)],'gold',2);a.dot(x,8,'paper')
  elif i==10:
   a=fresh();a.shadow(12,21,21);a.oval((1,14,23,22),'paper')
   for x,y in [(5,15),(10,13),(16,14),(19,17),(12,18)]:a.oval((x-3,y-3,x+3,y+3),'gold');a.line([(x-1,y),(x+1,y+1)],'light')
   a.line([(6,12),(9,16),(18,15)],'dark')
  elif i==15:
   a=fresh();a.shadow(12,21,21)
   for y in (16,12,8):a.poly([(3,y+4),(13,y-2),(22,y+4)],'paper');a.line([(6,y+3),(18,y+3)],'gold')
 elif family=='textile' and i==18:
  a=fresh();a.plank(1,2,29,2);a.line([(15,4),(15,7),(6,11),(26,11)],'wood');a.poly([(11,10),(6,12),(2,24),(7,26),(11,17),(7,30),(26,30),(22,17),(26,26),(30,24),(25,12),(20,10)],'purple');a.line([(16,12),(16,29)],'gold');a.line([(9,28),(24,28)],'gold');a.poly([(12,9),(19,9),(21,16),(15,19),(10,16)],'paper')
 elif family=='animal' and i==11:
  # Ibex swept horns curl behind the head; oryx has straight upright horns.
  a.rect((38,0,60,11),(0,0,0,0),None);a.line([(45,13),(43,7),(35,4),(29,6)],'gold',2);a.line([(49,13),(46,5),(38,1),(33,2)],'stone',2);a.line([(44,23),(42,27)],'wooddark',2)
 elif family=='plant' and i in (0,1,2,3,5,7,8,9,10,13,14,15,16,17):
  a=fresh();a.shadow(16,37,24);s=round(math.sin(f*math.tau/12))
  if i in (13,14):a.pot(16,38,17,12,0,'clay')
  base=27 if i in (13,14) else 36
  if i in (0,1,2,3):
   for n,x in enumerate((5,10,16,22,27)):
    top=9+(n*3)%8;a.line([(16,base),(x+s,top+7)],'deep')
    if i==2:
     a.line([(x+s,top+7),(x+5+s,top+2),(x+9+s,top+5)],'green')
     for k in range(3):a.line([(x+4+s+k*2,top+4+k),(x+4+s+k*2,top+7+k)],'gold')
    elif i==3:
     a.oval((x-2+s,top,x+2+s,top+9),'wood');a.line([(x+s,top+2),(x+s,top+7)],'gold')
    else:
     for k in range(4):
      y=top+k*3;a.poly([(x+s,y+3),(x-3+s,y),(x+s,y+1)],'gold','wood');a.poly([(x+s,y+4),(x+3+s,y+1),(x+s,y+2)],'gold','wood')
     if i==1:a.line([(x-2+s,top),(x-4+s,top-5)],'gold');a.line([(x+2+s,top),(x+4+s,top-5)],'gold')
    a.leaf(16,base-6,x-16+s,-8,'leaf')
  elif i==16:
   for x,y in [(6,31),(13,28),(22,30),(27,33),(16,34)]:
    a.oval((x-4+s,y-3,x+4+s,y+3),'deep')
    for dx,dy in [(-2,-1),(1,-2),(2,1)]:a.dot(x+dx+s,y+dy,'leaf')
  elif i in (13,14,15,17):
   for n,x in enumerate((6,12,20,26)):
    top=10+(n%2)*5;a.line([(16,base),(x+s,top)],'deep')
    for k in range(3):
     y=top+k*4
     if i==15:
      for dx in (-4,4):a.line([(x+s,y+3),(x+dx+s,y-1)],'green');a.dot(x+dx+s,y-1,'leaf')
     elif i==17:
      a.oval((x-5+s,y-2,x+s,y+2),'leaf');a.line([(x-4+s,y),(x+s,y+1)],'green');a.oval((x+s,y+1,x+6+s,y+4),'leaf')
     elif i==14:
      a.oval((x-5+s,y-2,x+s,y+2),'green');a.oval((x+s,y,x+5+s,y+4),'leaf')
     else:
      a.poly([(x+s,y),(x-5+s,y-3),(x-4+s,y),(x-6+s,y+1),(x-2+s,y+3)],'green');a.leaf(x+s,y,5,-4,'leaf')
  elif i==10:
   for x in (5,27):a.rect((x,3,x+1,37),'wood')
   for y in (7,18,29):a.line([(5,y),(28,y)],'gold')
   a.line([(16,36),(9+s,25),(22+s,17),(14+s,5)],'deep',2)
   for x,y in [(11,24),(21,16),(15,7)]:a.leaf(x+s,y,5,-3);a.line([(x+s,y),(x+3+s,y+8)],'leaf',2)
  else:
   for n,x in enumerate((7,15,24)):
    top=12+n%2*4;a.line([(16,base),(x+s,top)],'deep')
    for k in range(3):
     y=top+k*5;a.leaf(x+s,y,-4,-3,'green');a.leaf(x+s,y+2,5,-2,'leaf')
     if i==5:
      for dx,dy in [(0,-2),(-2,0),(2,0),(0,2)]:a.oval((x+dx-1+s,y+dy-1,x+dx+1+s,y+dy+1),'paper',None)
      a.dot(x+s,y,'gold')
     elif i==7:a.oval((x+s,y,x+2+s,y+5),'gold');a.line([(x+1+s,y+1),(x+1+s,y+4)],'wood')
     elif i==8:a.oval((x+s,y+1,x+4+s,y+5),'leaf');a.line([(x+1+s,y+2),(x+2+s,y+4)],'deep')
     else:a.line([(x+s,y+1),(x+3+s,y+2)],'gold',2)
 elif family=='effect' and i==14:
  a=fresh()
  for n in range(3):
   age=(f+n*4)%12;x=14+round(math.sin(age*.5+n)*2);y=33-age*2;a.line([(x,y),(x+2,y-2),(x+1,y-4)],(243,221,178,180-age*10))
 elif family=='effect' and i==23:
  a=fresh()
  for n in range(5):
   age=(f+n*2)%12;x=3+(n*7+age*2)%26;y=9+(n*3+age)%25;a.line([(x,y),(x+3,y-1)],'gold');a.dot(x,y,'wood')
 return a.im
