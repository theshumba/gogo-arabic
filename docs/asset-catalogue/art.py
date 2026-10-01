"""Native-pixel drawing tools and 500 explicit subject recipes. No external art inputs.
All coordinates are pixels on the shared 16px world grid. No individual resizing.
"""
from PIL import Image, ImageDraw
import math
P=dict(ink='#493025',wood='#975c3b',wooddark='#69432f',gold='#d5a44d',light='#f7d69b',clay='#c27b54',dark='#874932',green='#477947',leaf='#86a95d',deep='#2c553e',paper='#f3ddb2',red='#a64232',teal='#2f7f86',blue='#4d949c',water='#00bfd0',stone='#9a9080',metal='#737f82',white='#eee6cf',purple='#765375',shadow='#785033')
class Art:
 def __init__(self,w=32,h=32): self.im=Image.new('RGBA',(w,h));self.d=ImageDraw.Draw(self.im)
 def c(self,c):return P.get(c,c)
 def rect(self,b,c='wood',edge='ink'):self.d.rectangle(tuple(map(round,b)),fill=self.c(c),outline=self.c(edge) if edge else None)
 def oval(self,b,c='clay',edge='ink'):self.d.ellipse(tuple(map(round,b)),fill=self.c(c),outline=self.c(edge) if edge else None)
 def poly(self,ps,c='wood',edge='ink'):self.d.polygon([(round(x),round(y)) for x,y in ps],fill=self.c(c));self.line(ps+[ps[0]],edge) if edge else None
 def line(self,ps,c='ink',width=1):self.d.line([(round(x),round(y)) for x,y in ps],fill=self.c(c),width=width)
 def dot(self,x,y,c='light'):self.d.point((round(x),round(y)),fill=self.c(c))
 def shadow(self,x,y,w):self.oval((x-w//2,y-2,x+w//2,y+2),(73,48,37,55),None)
 def plank(self,x,y,w,h=4):
  self.rect((x,y,x+w,y+h));self.line([(x+2,y+1),(x+w-2,y+1)],'gold');self.dot(x+2,y+3,'ink');self.dot(x+w-2,y+3,'ink')
 def pot(self,x,y,w=14,h=15,kind=0,c='clay'):
  # y is base, shoulders and rims change with the vessel construction.
  self.poly([(x-w//2,y-h+3),(x-w//2+2,y-2),(x-w//3,y),(x+w//3,y),(x+w//2-2,y-2),(x+w//2,y-h+3)],c)
  self.oval((x-w//2,y-h,x+w//2,y-h+5),c);self.oval((x-w//2+2,y-h+1,x+w//2-2,y-h+3),'wooddark',None)
  self.line([(x-w//2+2,y-h+6),(x-w//2+3,y-3)],'light');self.line([(x-w//3,y-2),(x+w//3,y-2)],'dark')
  if kind&1:self.oval((x+w//2-1,y-h+4,x+w//2+4,y-3),c);self.oval((x+w//2,y-h+5,x+w//2+2,y-5),(0,0,0,0),None)
  if kind&2:self.line([(x-w//2,y-h+4),(x-w//2-4,y-h+1),(x-w//2-3,y-h+7),(x-w//2+1,y-h+9)],c,2)
  if kind&4:self.oval((x-w//2,y-h-1,x+w//2,y-h+3),c);self.rect((x-1,y-h-3,x+1,y-h-1),'wood')
 def leaf(self,x,y,dx,dy,c='green'):
  self.poly([(x,y),(x+dx*.3-dy*.2,y+dy*.3+dx*.2),(x+dx,y+dy),(x+dx*.5+dy*.2,y+dy*.5-dx*.2)],c,None)
 def wheel(self,x,y,r=7,phase=0):
  self.oval((x-r,y-r,x+r,y+r),'wooddark');self.oval((x-r+2,y-r+2,x+r-2,y+r-2),'gold')
  for n in range(6):
   t=n*math.tau/6+phase;self.line([(x,y),(x+math.cos(t)*(r-2),y+math.sin(t)*(r-2))],'wooddark')
  self.oval((x-1,y-1,x+1,y+1),'metal')
 def woven(self,x,y,w,h,c='gold'):
  self.rect((x,y,x+w,y+h),c)
  for yy in range(y+2,y+h,3):self.line([(x+1,yy),(x+w-1,yy)],'wood')
  for xx in range(x+2,x+w,4):self.line([(xx,y+1),(xx,y+h-1)],'light')
 def flame(self,x,y,f):
  q=round(math.sin(f*math.tau/12)*2);self.poly([(x-4,y),(x-5,y-4),(x-2,y-7),(x,y-13-q),(x+2,y-6),(x+4,y-3),(x+3,y)],'red',None);self.poly([(x-2,y),(x-2,y-5),(x+1,y-8+q),(x+2,y)],'gold',None);self.line([(x,y-1),(x,y-4)],'light')
 def steam(self,x,y,f):
  for k in range(3):
   t=(f+k*4)%12;xx=x+round(math.sin(t*.7+k)*2);self.line([(xx,y-t),(xx+1,y-t-2)],(243,221,178,180-t*10))

class SmallArt(Art):
 """Rasterise half-size construction coordinates directly into a native pixel canvas.
 This transforms geometric instructions, never resizes raster pixels.
 """
 def __init__(self,w,h):super().__init__(max(16,(w+1)//2),max(16,(h+1)//2))
 def rect(self,b,c='wood',edge='ink'):super().rect(tuple(round(v/2) for v in b),c,edge)
 def oval(self,b,c='clay',edge='ink'):super().oval(tuple(round(v/2) for v in b),c,edge)
 def poly(self,ps,c='wood',edge='ink'):
  pts=[(round(x/2),round(y/2)) for x,y in ps];self.d.polygon(pts,fill=self.c(c),outline=self.c(edge) if edge else None)
 def line(self,ps,c='ink',width=1):super().line([(round(x/2),round(y/2)) for x,y in ps],c,max(1,round(width/2)))
 def dot(self,x,y,c='light'):super().dot(round(x/2),round(y/2),c)

def food_shape(a,i,kind):
 # Small hand-authored produce silhouettes; seed, stalk and cut surfaces carry identity.
 if kind=='fruit':
  if i==0:
   a.line([(8,2),(8,6),(3,9)],'green');
   for x,y in [(4,7),(8,6),(11,8),(6,11),(10,11)]:a.oval((x-1,y-2,x+2,y+2),'dark');a.dot(x,y-1,'gold')
  elif i in (1,2,9,10,15,24):
   col=['purple','red','gold','wood','clay','gold'][[1,2,9,10,15,24].index(i)];a.oval((2,4,13,14),col);a.oval((4,6,11,12),'paper' if i==10 else 'light',None)
   if i in (2,24):
    for dx,dy in [(6,7),(9,7),(5,9),(8,10),(10,10)]:a.dot(dx,dy,'red')
   else:a.oval((6,8,9,11),'wooddark' if i in (10,15) else col,None)
   a.line([(8,4),(7,2),(9,2)],'green')
  elif i==3:a.poly([(2,8),(4,5),(10,4),(13,7),(12,11),(6,13),(3,11)],'gold');a.leaf(9,4,4,-3)
  elif i==4:a.poly([(2,6),(13,6),(11,12),(7,14),(3,11)],'clay');a.line([(3,7),(12,7)],'light');a.line([(8,7),(6,12)],'paper')
  elif i in (5,18,23):
   a.poly([(7,3),(10,3),(10,6),(13,10),(12,14),(4,14),(2,11),(5,6)],'gold' if i!=23 else 'leaf');a.line([(8,3),(8,1)],'wood');a.line([(5,10),(5,12)],'light')
   if i==18:
    a.oval((2,7,14,14),'gold');a.line([(4,9),(5,12)],'light');a.leaf(9,4,4,-2)
   if i==23:
    for x,y in [(8,8),(10,11),(5,13)]:a.dot(x,y,'dark')
  elif i==6:
   a.oval((2,5,13,14),'red');a.oval((10,6,15,10),(0,0,0,0),None);a.line([(8,6),(8,2)],'wood');a.leaf(8,4,-4,-2);a.dot(4,8)
  elif i in (7,19):
   for y in range(5,14,3):
    for x in range(3+(y-5)//3,13-(y-5)//3,3):a.oval((x,y,x+2,y+2),'purple' if i==7 else 'wooddark');a.dot(x,y,'clay')
   a.line([(8,5),(8,2)],'green')
  elif i==8:
   a.poly([(1,5),(14,5),(12,12),(8,15),(4,12)],'green');a.poly([(2,5),(13,5),(11,11),(8,13),(5,11)],'red');a.line([(3,6),(12,6)],'paper')
   for x,y in [(5,8),(9,8),(8,11)]:a.dot(x,y,'ink')
  elif i==11:
   for n in range(3):a.line([(5+n*2,3),(3+n*2,7),(4+n*2,11),(7+n*2,13),(11+n,11)],'gold',2)
   a.rect((7,2,10,4),'wood')
  elif i==12:
   a.oval((3,6,12,15),'gold');
   for y in range(7,15,3):a.line([(4,y),(11,y+2)],'wood')
   for dx in (-5,0,5):a.leaf(8,7,dx,-6)
  elif i==13:
   a.poly([(2,6),(5,4),(11,4),(14,6),(11,11),(8,15),(4,11)],'red');
   for x,y in [(4,7),(8,6),(11,8),(7,10),(9,12)]:a.dot(x,y,'gold')
   for dx in (-4,4):a.leaf(8,5,dx,-3)
  elif i==14:
   a.line([(4,9),(8,2),(12,8)],'green');a.oval((1,8,6,13),'red');a.oval((9,8,14,13),'red');a.dot(3,9);a.dot(11,9)
  elif i==16:
   a.woven(1,9,13,6)
   for x,y in [(3,6),(8,5),(11,7)]:a.oval((x-2,y-2,x+2,y+2),'clay');a.dot(x,y-1)
  elif i==17:
   a.line([(2,13),(12,3)],'wood');a.leaf(8,7,-5,-4);a.oval((8,5,13,11),'purple');a.oval((2,9,7,14),'purple')
  elif i==20:
   a.line([(3,14),(10,2)],'wood');
   for x,y,dx in [(5,10,-4),(7,7,5),(9,4,-4)]:a.leaf(x,y,dx,-2,'leaf');a.oval((x,y,x+2,y+3),'deep')
  elif i in (21,22):
   for n in range(3):
    a.line([(3+n*3,3),(2+n*3,8),(4+n*3,13),(7+n*2,12)],'dark' if i==21 else 'clay',3)
    for y in (6,10):a.dot(3+n*3,y,'light')
 elif kind=='vegetable':
  if i<=3:
   for dx in (-4,0,4):a.leaf(8,6,dx,-5)
   if i==0:
    for x in (5,8,11):a.poly([(x-2,6),(x+2,6),(x,15)],'clay');a.dot(x,8,'gold')
   else:a.oval((3,5,13,13),'paper' if i==1 else 'red');a.line([(8,12),(7,15)],'wood');a.line([(5,7),(5,9)],'light')
   if i==3:
    a.rect((1,5,14,15),(0,0,0,0),None)
    for x,y in [(4,7),(10,6),(8,11)]:a.oval((x-2,y,x+2,y+3),'red');a.line([(x,y+3),(x+1,y+5)],'paper')
  elif i in (4,5,6,9,24):
   a.poly([(4,4),(8,3),(12,7),(13,12),(10,15),(5,14),(3,10)],['purple','green','leaf','gold','dark'][[4,5,6,9,24].index(i)]);a.line([(5,5),(4,2),(7,1)],'green',2);a.line([(6,6),(5,10)],'light')
   if i in (5,6):a.line([(9,6),(11,12)],'deep');a.dot(7,9,'green')
  elif i in (7,8):
   if i==7:
    a.oval((1,6,14,14),'clay');a.oval((5,5,10,14),'gold');a.line([(8,5),(9,2)],'wood',2)
   else:a.oval((5,1,10,9),'gold');a.oval((2,7,13,15),'gold');a.line([(8,2),(9,0)],'wood')
  elif i==10:
   a.line([(3,3),(12,7),(8,14)],'green')
   for x,y in [(4,7),(10,10),(5,12)]:a.oval((x-2,y-2,x+2,y+2),'red');a.dot(x,y-2,'leaf');a.dot(x-1,y-1)
  elif i==11:
   for x in (3,6,9):a.oval((x,5,x+4,14),'red')
   a.line([(8,6),(7,2),(10,2)],'green',2);a.line([(4,7),(4,10)],'clay')
  elif i in (12,13):
   a.line([(8,1),(8,15)],'wood')
   for n in range(3):
    y=3+n*4
    if i==12:a.poly([(7,y),(12,y+1),(11,y+4),(5,y+5),(9,y+2)],'red')
    else:a.oval((3,y,12,y+5),'paper');a.line([(7,y),(7,y+4)],'clay')
  elif i in (14,15,16):
   if i==14:a.poly([(8,4),(13,8),(12,13),(4,14),(2,10)],'clay');a.line([(8,5),(8,1)],'green');a.line([(6,7),(5,11)],'light')
   else:
    for x in range(4,13,3):a.line([(x,14),(x-1,8)],'paper',2);a.line([(x-1,8),(x-3,1)],'green',2);a.line([(x-1,8),(x+1,2)],'leaf')
   if i==16:
    a.rect((2,0,14,15),(0,0,0,0),None);a.poly([(6,14),(11,14),(12,7),(14,1),(10,3),(9,0),(7,5),(3,1),(5,8)],'green');a.rect((6,9,11,14),'paper')
  elif i in (17,18,19,20):
   a.oval((2,5,14,15),'green');
   if i==17:
    a.oval((4,6,11,12),'leaf');a.line([(5,8),(9,7),(10,10),(7,12)],'deep')
   elif i==20:
    for x,y in [(4,8),(8,5),(10,10)]:a.poly([(x-2,y+3),(x,y-3),(x+3,y+3)],'leaf')
   else:
    for x,y in [(3,7),(7,4),(10,6),(7,9)]:a.oval((x,y,x+4,y+4),'paper' if i==18 else 'deep')
  elif i in (21,22,23):
   for n in range(1 if i==22 else 3):
    x=2+n*3;a.poly([(x,12),(x+2,4),(x+5,2),(x+5,8),(x+2,14)],'green')
    if i==23:a.oval((x,7,x+5,11),'leaf');a.line([(x+1,9),(x+3,9)],'deep')
    if i==22:
     for x,y in [(5,10),(6,7),(7,4)]:a.oval((x,y,x+2,y+2),'leaf')
 return a

def still_small(family,i):
 a=Art(16,16)
 if family in ('fruit','vegetable'):return food_shape(a,i,family).im
 return a.im

def prepared(i):
 a=Art(24,24);a.shadow(12,21,20)
 if i<=10 or i==18 or i in (22,23):
  a.oval((2,10,21,21),'clay');a.oval((3,8,20,17),'paper');a.oval((5,10,18,16),['gold','clay','paper','gold','deep','dark','gold','purple','green','white','white'][i%11])
  if i==2:
   for y in range(10,16,2):a.line([(7,y),(17,y)],'light')
  elif i==4:
   for x,y in [(7,11),(13,11),(10,14)]:a.rect((x,y,x+4,y+2),'deep');a.line([(x+1,y),(x+3,y+2)],'leaf')
  elif i in (5,10,18):
   for x,y in [(7,11),(14,11),(10,14)]:a.oval((x-1,y-1,x+2,y+2),'dark' if i==5 else 'white' if i==10 else 'deep')
  elif i==6:a.d.arc((7,11,16,15),0,320,fill=P['wood']);a.dot(12,13,'red')
  elif i==23:
   a.poly([(3,9),(15,7),(20,13),(8,17)],'wood');a.line([(18,10),(23,5)],'wood',2)
   for x,y in [(7,10),(11,10),(14,12),(9,13)]:a.oval((x,y,x+2,y+1),'leaf')
  elif i==22:
   for x,y in [(8,11),(14,13)]:
    for n in range(5):a.line([(x,y),(x+math.cos(n*math.tau/5)*3,y+math.sin(n*math.tau/5)*3)],'wood')
  else:
   for x,y in [(7,12),(11,14),(15,11),(16,14)]:a.dot(x,y,'green' if i%2 else 'paper')
 elif i==11:
  a.oval((3,7,21,20),'gold');a.poly([(12,11),(21,15),(21,19),(12,16)],'light');a.line([(12,11),(12,16)],'wood');a.dot(16,16,'wood')
 elif i==12:a.pot(12,21,17,11,4,'clay');a.rect((7,7,17,11),'gold');a.line([(8,8),(15,8)],'light')
 elif i==13:
  a.poly([(3,10),(17,7),(21,16),(7,20)],'gold')
  for y in range(11,18,3):
   for x in range(7,18,4):a.oval((x,y,x+2,y+2),'dark');a.dot(x,y,'light')
 elif i in (14,16,17):
  a.pot(12,21,14,16,4,'gold' if i==14 else 'teal')
  for x,y in [(8,10),(12,14),(15,9)]:a.oval((x,y,x+3,y+3),'gold' if i==16 else 'leaf' if i==17 else 'paper')
 elif i in (15,19,20):
  a.rect((9,3,14,7),'wood');a.poly([(9,7),(14,7),(17,11),(17,21),(6,21),(6,11)],'dark' if i!=20 else 'teal');a.line([(8,12),(8,18)],'light');a.rect((8,14,15,18),'paper')
  if i==19:a.oval((16,10,21,17),'clay');a.oval((17,11,19,15),(0,0,0,0),None)
 elif i==21:
  for x in (5,9,13):a.poly([(x,6),(x+3,5),(x+6,20),(x+3,21)],'wood');a.line([(x+1,7),(x+4,19)],'clay')
  a.line([(5,12),(18,10)],'gold',2)
 else:
  a.poly([(7,5),(17,5),(15,10),(21,19),(17,22),(5,22),(2,19),(9,10)],'paper');a.line([(7,9),(16,9)],'wood',2)
  for x,y in [(8,16),(12,18),(15,15),(9,20)]:a.dot(x,y,'ink')
 return a.im

def bakery(i):
 a=Art(24,24);a.shadow(12,21,19)
 if i in (0,1,4,8,12,16):
  if i==12:a.poly([(3,18),(12,5),(21,18)],'gold')
  elif i==16:a.rect((4,9,20,18),'gold')
  else:a.oval((3,8 if i!=4 else 5,21,20),'gold')
  if i==1:a.line([(5,14),(10,12),(19,13)],'dark')
  elif i==8:
   for n in range(8):a.line([(12,14),(12+math.cos(n*math.tau/8)*6,14+math.sin(n*math.tau/8)*4)],'dark')
  else:
   for x in (7,11,15):a.line([(x,11),(x+3,14)],'light');a.dot(x+1,17,'wood')
 elif i in (2,6):
  a.oval((3,7,21,21),'gold');a.oval((7,10,17,17),'dark' if i==6 else (0,0,0,0),None)
  if i==6:a.d.arc((8,10,17,18),0,300,fill=P['light'],width=2)
  else:
   for x,y in [(6,10),(10,8),(16,9),(19,14),(8,19)]:a.dot(x,y,'paper')
 elif i in (3,17,18):
  for n in range(3):a.line([(5+n*4,5),(3+n*4,10),(6+n*4,15),(4+n*4,20)],'gold',3);a.line([(4+n*4,6),(4+n*4,9)],'light')
  if i==17:
   a.rect((1,2,22,21),(0,0,0,0),None)
   for x in (4,9,14,19):a.line([(x,5),(x-1,20)],'gold',3);a.line([(x,6),(x-1,18)],'light')
  if i==18:
   a.rect((1,2,22,21),(0,0,0,0),None)
   for y in range(5,21,4):a.oval((5,y-2,16,y+3),'gold');a.line([(7,y),(14,y+1)],'light')
 elif i==5:
  a.poly([(3,7),(8,10),(12,11),(17,9),(21,5),(19,15),(14,20),(8,18),(4,13)],'gold');a.line([(8,11),(10,16)],'light');a.line([(13,12),(14,17)],'dark')
 elif i in (7,9,10,11):
  for x,y in [(7,11),(15,11),(11,17)]:
   if i==9:a.poly([(x-4,y),(x,y-4),(x+4,y),(x,y+3)],'gold');a.line([(x-3,y+1),(x+2,y+1)],'green')
   elif i==11:a.rect((x-3,y-3,x+3,y+2),'gold');a.dot(x,y,'paper')
   else:a.oval((x-3,y-3,x+3,y+3),'gold');a.oval((x-1,y-1,x+1,y+1),'dark' if i==7 else 'light')
 elif i==13:a.poly([(2,14),(6,7),(17,7),(22,14),(17,20),(6,20)],'gold');a.poly([(5,14),(8,10),(16,10),(19,14),(16,17),(8,17)],'paper');a.dot(12,13,'red')
 elif i in (14,15):
  for y in range(17,8,-3):a.oval((3,y-2,21,y+3),'gold' if i==14 else 'paper');a.line([(6,y),(18,y)],'clay')
 elif i==19:a.oval((2,17,22,21),'wood');a.oval((4,6,20,20),'clay');a.rect((10,4,14,7),'wood');a.line([(6,10),(6,14)],'light')
 elif i in (20,21):
  a.plank(2,12,20,9)
  if i==20:
   for x,y in [(7,15),(15,15),(11,19)]:a.oval((x-3,y-2,x+3,y+2),'paper')
  else:a.oval((4,13,20,20),'paper');a.line([(3,10),(21,10)],'gold',3);a.line([(1,10),(23,10)],'wood')
 elif i==22:
  a.oval((3,7,21,19),'wood');a.oval((5,9,19,17),'paper')
  for y in range(10,17,2):a.line([(6,y),(18,y)],'stone')
  for x in range(7,19,2):a.line([(x,10),(x,16)],'stone')
 elif i==23:a.line([(12,2),(12,20)],'wood',3);a.rect((5,10,19,21),'wood');a.oval((7,12,17,19),'gold');a.line([(10,14),(14,16)],'light')
 else:
  for x in (3,20):a.line([(x,8),(x,22)],'metal',2)
  for y in (8,14,20):a.line([(3,y),(20,y)],'metal');a.oval((6,y-3,16,y),'gold')
 return a.im

def vessels(i):
 a=Art(24,32);a.shadow(12,29,21)
 if i in (0,1,2,6,7,8,9,10,11,14,16,17,18):
  configs={0:(12,22,1),1:(11,20,3),2:(8,18,2),6:(19,16,1),7:(19,15,5),8:(13,24,5),9:(15,15,7),10:(11,22,3),11:(11,12,4),14:(19,25,4),16:(8,23,0),17:(10,9,4),18:(9,7,4)}
  w,h,k=configs[i];a.pot(11,28,w,h,k,'metal' if i in (7,8,9,10) else 'clay')
  if i in (0,14):a.line([(7,18),(15,18)],'gold');a.line([(7,21),(15,21)],'dark')
  if i==10:a.poly([(7,12),(3,7),(2,13),(7,21)],'gold');a.rect((9,3,13,6),'gold')
  if i==11:
   for x in (6,11,16):a.line([(x,24),(x,30)],'gold');a.steam(11,13,3)
 elif i in (3,4,12,13,15):
  a.pot(12,28,20 if i!=13 else 10,10,1 if i in (4,13) else 0,'metal' if i==15 else 'clay')
  if i==12:a.rect((10,27,14,30),'gold');a.oval((7,29,17,31),'gold')
  if i==13:
   for y in (21,24,27):a.line([(8,y),(11,y)],'paper')
  if i==15:
   for y in (22,25):
    for x in (6,9,12,15,18):a.dot(x,y,'ink')
 elif i==5:a.oval((2,23,22,29),'clay');a.poly([(3,24),(11,8),(14,8),(21,24)],'clay');a.rect((10,6,15,9),'wood');a.line([(10,12),(6,22)],'light')
 elif i in (19,20,21):
  a.woven(3,15 if i!=20 else 8,18,13 if i!=20 else 20)
  if i==19:a.d.arc((4,4,20,22),180,360,fill=P['wood'],width=2)
  elif i==20:a.oval((5,6,19,12),'wood');a.oval((7,7,17,10),'ink');a.line([(4,9),(1,2),(20,2),(22,11)],'wood')
  else:a.woven(3,11,18,5);a.rect((10,15,13,19),'wood')
 elif i==22:a.poly([(8,7),(15,7),(16,11),(20,17),(19,27),(12,30),(4,26),(3,18),(7,11)],'dark');a.rect((9,4,14,8),'wood');a.line([(5,13),(2,7),(6,3),(18,3),(22,7),(19,14)],'gold')
 elif i==23:a.oval((5,17,20,30),'gold');a.oval((8,10,17,21),'gold');a.rect((10,5,14,11),'wood');a.line([(11,7),(8,1),(19,0)],'wood')
 else:
  a.woven(3,16,18,13,'wood');a.line([(4,18),(4,9),(20,9),(20,18)],'metal',2);a.line([(3,19),(21,19)],'metal');a.line([(4,26),(20,26)],'metal')
 return a.im

def implements(i,family):
 a=SmallArt(24,32) if family=='kitchen' and i not in (19,20,21,22) else Art(24,32);a.shadow(12,29,19)
 if family=='kitchen':
  if i in (0,1,2,3,18):
   a.line([(12,8),(12,29)],'wood',2)
   if i in (0,1):a.oval((7,3,17,12),'metal');a.oval((9,5,15,9),'stone')
   elif i in (2,18):a.poly([(6,2),(18,2),(16,12),(9,12)],'wood');a.line([(8,4),(16,4)],'gold')
   else:
    for x in (7,10,13):a.oval((x,1,x+4,14),None,'metal');a.rect((10,13,14,27),'wood')
   if i==18:a.rect((6,2,18,12),(0,0,0,0),None);a.oval((5,2,19,11),'wood');a.line([(8,6),(16,6)],'gold')
   if i==1:
    for x,y in [(10,5),(14,5),(12,8)]:a.dot(x,y,'ink')
  elif i==4:a.pot(11,28,19,12,0,'stone');a.line([(11,21),(20,6)],'stone',4);a.line([(11,20),(19,7)],'light')
  elif i==5:a.line([(12,1),(12,30)],'wood',3);a.rect((8,7,16,25),'gold');a.line([(10,9),(10,22)],'light')
  elif i in (6,7):a.rect((10,19,13,29),'wood');a.poly([(10,3),(15 if i==6 else 21,4),(15 if i==6 else 21,16),(13,20),(10,20)],'metal');a.line([(12,5),(12,17)],'white')
  elif i==8:
   a.poly([(7,6),(17,6),(20,28),(4,28)],'metal');a.line([(9,6),(9,2),(15,2),(15,6)],'metal',2)
   for y in (11,16,21):
    for x in (8,13):a.line([(x,y),(x+2,y)],'ink')
  elif i==9:a.rect((4,18,20,28),'wood');a.pot(12,19,13,10,0,'metal');a.line([(12,9),(12,5),(22,5)],'metal',2);a.rect((20,3,22,7),'wood')
  elif i==10:a.oval((3,19,21,29),'clay');a.poly([(8,24),(12,14),(16,24)],'gold');a.line([(6,24),(18,24)],'light')
  elif i in (11,12):a.line([(5,28),(12,6),(19,28)],'wood' if i==11 else 'metal',2);a.oval((9,4,15,10),'metal');a.line([(6,24),(9,20)],'gold')
  elif i==13:
   for x in (5,10,15):a.line([(x,28),(x+4,2)],'metal');a.rect((x-1,23,x+2,29),'wood')
  elif i==14:a.rect((3,10,21,29),'wood');a.rect((9,3,15,11),'wood');a.oval((11,5,13,7),'ink');a.line([(7,16),(17,24)],'gold');a.line([(8,23),(16,15)],'dark')
  elif i==15:a.oval((2,11,22,28),'gold');a.oval((5,14,19,25),'dark');a.line([(2,16),(0,19),(2,22)],'gold');a.line([(22,16),(23,19),(22,22)],'gold')
  elif i==16:a.line([(12,18),(12,30)],'wood',2);a.oval((5,5,19,20),'metal');a.oval((7,7,17,18),'paper');a.line([(8,10),(16,16)],'stone');a.line([(8,15),(16,10)],'stone')
  elif i==17:a.poly([(2,7),(22,7),(14,19),(13,28),(10,28),(10,19)],'metal');a.oval((2,4,22,10),'metal');a.oval((5,6,19,8),'ink')
  elif i==19:
   a.rect((3,28,21,30),'wood');a.line([(12,28),(12,6)],'gold',2);a.line([(3,8),(21,8)],'metal');
   for x in (4,20):a.line([(x,8),(x-3,19),(x+3,19),(x,8)],'gold');a.oval((x-3,18,x+3,21),'gold')
  elif i==20:
   a.plank(2,27,20)
   for x in (5,10,15):a.oval((x-2,10,x+4,27),'paper');a.line([(x,12),(x,24)],'clay')
  elif i==21:
   a.plank(1,3,22)
   for x in (4,11,18):a.line([(x,5),(x,16)],'metal',2);a.oval((x-3,14,x+4,25),'metal');a.oval((x-1,16,x+2,22),'stone')
  elif i==22:
   a.pot(12,25,20,12,0,'metal');a.flame(12,18,3)
   for x in (5,18):a.line([(x,24),(x-1,30)],'metal',2)
  elif i==23:a.oval((3,12,21,25),'metal');a.line([(6,23),(4,30)],'wood',2);a.line([(18,23),(20,30)],'wood',2);a.line([(12,13),(12,3)],'wood',2)
  else:a.poly([(5,29),(5,12),(7,5),(13,4),(17,7),(17,16),(20,13),(23,15),(20,22),(17,24),(17,29)],'red');a.line([(6,25),(17,25)],'gold')
 else:
  if i<8:
   a.line([(12,8),(12,29)],'wood',2);a.line([(11,27),(11,11)],'gold')
   if i==0:a.poly([(6,4),(18,4),(17,13),(12,16),(7,13)],'metal');a.line([(12,5),(12,12)],'stone')
   elif i==1:
    a.line([(5,12),(19,12)],'metal',2)
    for x in (5,9,14,18):a.line([(x,12),(x,2)],'metal',2)
   elif i in (2,3):a.d.arc((2,1,22,17),185,355,fill=P['metal'],width=3);a.line([(20,8),(19,19 if i==3 else 13)],'wood',2)
   elif i==4:
    a.line([(2,8),(22,8)],'wood',3)
    for x in range(3,23,4):a.line([(x,8),(x,14)],'metal')
   elif i==5:a.poly([(4,3),(20,3),(18,10),(7,10)],'metal')
   elif i==6:
    a.pot(10,28,15,15,1,'teal');a.line([(4,19),(1,10)],'teal',3);a.oval((0,7,5,12),'metal')
   else:
    a.line([(5,28),(12,13),(18,1)],'metal',2);a.line([(19,28),(12,13),(5,1)],'metal',2);a.oval((3,22,8,29),'wood');a.oval((16,22,21,29),'wood')
  elif i in (8,9,12,13,14):
   a.line([(12,9),(9,30)],'wood',3)
   if i in (8,9):a.poly([(6,4),(18,2),(22,11),(13,14),(9,9)],'metal');a.line([(20,5),(21,10)],'white')
   if i==9:a.rect((5,1,23,15),(0,0,0,0),None);a.poly([(8,4),(19,4),(19,8),(5,12),(3,9)],'metal');a.line([(6,10),(17,6)],'white')
   elif i==12:a.rect((3,5,21,12),'wood');a.line([(4,6),(20,6)],'gold')
   elif i==13:a.poly([(4,4),(20,4),(20,8),(15,10),(9,9),(3,8)],'metal')
   else:a.rect((10,2,14,15),'metal');a.line([(11,3),(11,13)],'white');a.rect((8,16,13,28),'wood')
  elif i in (10,11):
   a.poly([(2,7),(20,7),(18,18),(3,22)],'metal');
   for x in range(4,19,3):a.poly([(x,19),(x+1,22),(x+2,18)],'metal')
   a.rect((2,2,6,9),'wood');
   if i==10:a.rect((18,2,22,9),'wood')
  elif i==15:a.line([(12,1),(12,7),(18,9),(18,16),(12,18),(12,29)],'metal',2);a.rect((9,1,15,4),'wood');a.rect((16,10,20,15),'wood')
  elif i==16:a.poly([(2,22),(18,18),(22,22),(7,28),(2,27)],'wood');a.poly([(10,21),(12,11),(15,11),(15,20)],'metal');a.line([(4,22),(17,20)],'gold')
  elif i==17:a.line([(12,1),(12,19)],'gold');a.poly([(8,20),(16,20),(17,24),(12,30),(7,24)],'metal')
  elif i==18:a.poly([(3,3),(7,3),(7,23),(22,23),(22,28),(3,28)],'wood');
  elif i==19:a.line([(3,29),(12,4),(21,29)],'metal',2);a.oval((10,2,14,6),'gold');a.line([(7,18),(17,18)],'wood')
  elif i==20:a.poly([(10,5),(15,5),(21,20),(13,28),(4,20)],'dark');a.line([(7,20),(17,20)],'gold');a.line([(12,5),(12,1)],'metal',3)
  elif i==21:a.line([(4,29),(15,9),(17,2)],'metal',2);a.line([(20,29),(9,9),(7,2)],'metal',2);a.dot(12,15,'gold')
  elif i==22:a.poly([(2,10),(22,10),(20,15),(15,17),(15,25),(21,27),(3,27),(9,25),(9,17),(4,15)],'metal');a.line([(4,11),(21,11)],'stone')
  elif i==23:a.oval((2,17,22,29),'stone');a.oval((4,16,20,23),'metal');a.line([(5,20),(18,18)],'white')
  else:
   a.woven(2,8,20,21,'paper')
   for x in (5,10,15,19):a.line([(x,11),(x,24)],'metal',2);a.rect((x-1,5,x+1,12),'wood')
 return a.im

def study(i):
 a=Art(32,32);a.shadow(16,29,28)
 if i in (0,1,2,3,4,7,9,10,17,22):
  if i==0:
   a.poly([(2,10),(13,8),(16,11),(19,8),(30,10),(30,27),(18,25),(16,27),(14,25),(2,27)],'paper');a.line([(16,11),(16,26)],'wood')
   for y in (13,17,21):a.line([(5,y),(12,y-1)],'clay');a.line([(20,y-1),(27,y)],'clay')
  elif i in (1,2):
   for n in range(3 if i==2 else 1):
    y=23-n*5;a.rect((5+n,y-10,26-n,y),'red' if n%2==0 else 'teal');a.rect((8+n,y-7,25-n,y-1),'paper');a.line([(5+n,y-10),(26-n,y-10)],'gold');a.rect((21-n,y-7,25-n,y-4),'gold')
  elif i in (3,4):
   a.rect((5,7,26,25),'paper');a.oval((3,5,8,27),'gold');a.oval((23,5,28,27),'gold')
   if i==3:a.rect((8,8,23,24),'gold');a.line([(14,7),(14,25)],'red',2)
   else:
    for y in (12,16,20):a.line([(11,y),(21,y)],'clay')
  elif i==7:a.rect((5,17,27,27),'stone');a.oval((8,19,18,25),'ink');a.rect((21,13,25,22),'wood')
  elif i in (9,10,22):
   a.rect((5,6,26,29),'wood');a.rect((7,8,24,26),'paper' if i==9 else 'ink' if i==10 else 'dark');a.line([(10,12),(21,12)],'clay');a.line([(10,16),(18,16)],'clay');
   if i==9:a.rect((13,2,18,7),'wood')
   if i==22:a.line([(25,3),(29,25)],'gold',2)
  else:a.poly([(10,3),(19,3),(23,26),(10,29),(6,8)],'dark');a.line([(8,8),(20,5)],'gold');a.line([(8,10),(3,2),(24,1),(29,25)],'wood')
 elif i in (5,6,8):
  a.line([(6,29),(23,3)],'wood',2)
  if i==6:a.poly([(12,18),(11,9),(22,1),(24,3),(23,11)],'paper');a.line([(12,17),(23,2)],'gold')
  elif i==8:a.rect((4,23,28,27),'clay');a.line([(7,24),(25,24)],'gold');a.line([(8,23),(8,29)],'dark');a.line([(25,23),(25,29)],'dark')
  else:a.line([(9,25),(23,3)],'gold');a.dot(6,29,'ink')
 elif i==11:
  a.rect((3,5,29,29),'wood');a.rect((5,7,27,27),'paper')
  for y in (11,17,23):
   a.line([(5,y),(27,y)],'metal')
   for x in ([8,12,20] if y==11 else [8,16,20,24]):a.oval((x-1,y-2,x+1,y+2),'dark')
 elif i in (12,13,24):
  a.rect((10,28,24,30),'wood');a.line([(17,27),(17,21)],'gold',2);a.oval((5,3,28,25),'gold' if i==12 else 'teal')
  if i==12:
   a.oval((7,5,26,23),'wooddark');a.line([(7,20),(24,8)],'gold',2);a.line([(17,5),(17,23)],'gold');a.oval((14,11,19,16),'gold')
  elif i==13:
   a.oval((7,5,26,23),'paper');a.d.ellipse((12,4,21,24),outline=P['gold'],width=2);a.line([(7,9),(27,19)],'gold',2);a.line([(6,18),(25,8)],'gold',2)
  else:
   a.d.ellipse((11,4,23,24),outline=P['gold']);a.line([(7,14),(26,14)],'gold');a.line([(8,8),(25,20)],'light')
 elif i==14:
  a.plank(7,2,18);a.plank(7,27,18)
  for x in (8,23):a.line([(x,5),(x,27)],'wood',2)
  a.poly([(10,6),(21,6),(17,15),(21,25),(10,25),(14,15)],'blue');a.poly([(11,24),(16,19),(20,24)],'gold');a.line([(16,14),(16,19)],'gold')
 elif i==15:a.oval((3,14,29,28),'stone');a.line([(7,23),(25,19)],'gold');a.poly([(16,23),(16,10),(23,20)],'metal')
 elif i==16:a.line([(5,29),(25,10)],'wood',3);a.line([(27,29),(7,10)],'wood',3);a.poly([(5,11),(16,15),(27,11),(25,20),(16,24),(7,20)],'paper');a.line([(16,15),(16,23)],'gold')
 elif i==18:a.rect((3,13,29,29),'wood');a.oval((3,5,29,21),'wood');a.rect((3,16,29,29),'wood');a.rect((14,15,18,21),'gold');a.line([(5,25),(27,25)],'gold')
 elif i==19:
  a.rect((2,3,30,29),'wood');
  for y in (6,14,22):
   for x in (5,14,23):a.rect((x,y,x+5,y+5),'ink');a.oval((x+1,y+1,x+4,y+4),'paper')
 elif i==20:
  for x in (4,27):a.rect((x,3,x+2,29),'wood')
  a.plank(3,8,26);a.plank(3,25,26);a.line([(16,1),(16,21)],'metal',2);a.line([(11,2),(21,2)],'wood',2);a.rect((8,20,25,24),'paper')
 elif i==21:a.rect((9,25,24,28),'gold');a.oval((12,9,21,23),'wood');a.oval((12,5,21,12),'wood');a.line([(15,10),(15,19)],'clay')
 else:a.oval((3,3,23,22),'gold');a.oval((6,6,20,19),(137,202,192,100),None);a.line([(21,21),(29,30)],'wood',4);a.line([(8,8),(13,7)],'white')
 return a.im

def furniture(i):
 a=Art(48 if i in (4,6,7,12,13,16) else 32,40);w=a.im.width;mid=w//2;a.shadow(mid,37,w-3)
 if i in (0,1,2,4):
  wide=w-8
  for x in (5,w-7):a.rect((x,25,x+2,37),'wood')
  a.plank(3,24,w-7,5)
  if i in (1,2,4):
   for x in (4,w-7):a.rect((x,8,x+2,25),'wood')
   for y in (9,14,19):a.plank(4,y,w-9,2)
  if i==2:
   a.woven(6,12,w-13,10);a.line([(2,25),(2,18),(8,18)],'wood',2);a.line([(w-3,25),(w-3,18),(w-9,18)],'wood',2)
 elif i in (3,14):
  a.poly([(3,15),(w-6,13),(w-2,29),(5,34),(1,29)],'red' if i==3 else 'gold');a.line([(6,17),(w-8,16),(w-5,27),(7,30),(6,17)],'paper')
  if i==3:a.poly([(mid,18),(mid+6,24),(mid,29),(mid-6,24)],'teal')
  else:
   for y in range(18,31,3):a.line([(6,y),(w-6,y-1)],'wood')
 elif i in (5,6,7,17):
  for x in (5,w-8):a.rect((x,23,x+3,37),'wood')
  if i==5:a.oval((1,11,w-2,28),'wood');a.oval((4,13,w-5,24),'gold');a.oval((6,15,w-7,22),'wood')
  else:a.plank(2,17,w-5,9);a.line([(5,22),(w-6,22)],'gold');a.line([(mid,18),(mid,24)],'dark')
  if i==6:a.rect((29,27,42,33),'wood');a.dot(35,30,'gold')
  if i==17:a.pot(mid,20,16,7,0,'paper');a.rect((5,5,w-7,16),'wood');a.rect((7,7,w-9,14),'blue')
 elif i in (8,9,10,11,20,21,23,24):
  a.rect((3,5,w-4,37),'wood');a.rect((6,8,w-7,34),'wooddark')
  if i in (8,9,21):
   for y in (15,24,33):a.plank(4,y,w-9,2)
   if i==21:
    a.rect((3,5,w-4,37),(0,0,0,0),None);a.rect((2,14,30,31),'wood');a.rect((5,17,27,28),'wooddark');a.line([(16,17),(16,28)],'gold');a.line([(5,30),(27,30)],'gold')
   if i==9:
    a.d.arc((3,0,w-4,17),180,360,fill=P['gold'],width=2)
    for y in (13,22,31):
     for x in (8,12,17,21):a.rect((x,y-5,x+2,y),'red' if x%2 else 'teal');a.dot(x,y-4,'gold')
  elif i in (11,23):
   for y in range(9,34,8):a.rect((6,y,w-7,y+6),'wood');a.dot(mid,y+3,'gold')
  elif i==24:
   for x,y in [(4,28),(12,18),(20,8)]:a.rect((x,y,28,35),'wood');a.line([(x,y),(28,y)],'gold')
  else:
   a.rect((6,8,mid-1,34),'wood');a.rect((mid+1,8,w-7,34),'wood');a.dot(mid-3,22,'gold');a.dot(mid+3,22,'gold')
   if i==20:a.poly([(3,6),(16,1),(28,6)],'wood');a.line([(8,11),(11,11),(11,27),(8,27),(8,11)],'gold')
 elif i in (12,13):
  for x in (4,w-7):a.rect((x,14,x+3,37),'wood')
  a.rect((7,16,w-8,33),'wood')
  if i==12:
   for x in (4,w-7):a.rect((x,1,x+2,22),'wood');a.oval((x-1,0,x+3,4),'gold')
   a.rect((8,18,w-9,31),'red');a.rect((8,16,18,23),'paper');a.line([(21,18),(21,31)],'gold',2)
  else:a.woven(8,17,w-17,14);a.rect((8,17,18,22),'paper')
 elif i==15:a.oval((4,31,28,38),'wood');a.rect((5,16,27,33),'wood');a.oval((5,10,27,22),'paper');a.line([(8,19),(8,32)],'gold');a.line([(24,19),(24,32)],'gold')
 elif i==16:
  for x,dy in [(2,2),(17,0),(32,3)]:a.rect((x,4+dy,x+13,36),'wood');a.woven(x+2,7+dy,9,25,'paper')
 elif i==18:a.oval((4,2,28,35),'gold');a.oval((7,5,25,32),'blue');a.line([(10,10),(19,7)],'white');a.line([(9,14),(15,12)],'white')
 elif i==19:a.line([(16,3),(16,34)],'wood',3);a.line([(5,37),(16,31),(27,37)],'wood',2);a.line([(6,10),(9,14),(16,14),(23,9)],'wood',2);a.oval((13,1,19,7),'gold')
 else:a.rect((3,18,29,36),'wood');a.rect((3,15,29,20),'gold');a.rect((13,19,18,25),'metal');a.line([(6,32),(26,32)],'gold')
 if i==23:
  a.rect((2,0,30,39),(0,0,0,0),None);a.shadow(16,37,25);a.rect((6,21,26,37),'wood');a.plank(4,19,24,3);a.rect((9,25,23,31),'wooddark');a.dot(16,27,'gold')
 return a.im

def textiles(i):
 a=Art(32,32);a.shadow(16,29,27)
 if i in (0,1,2,3,4,5,8,23):
  if i in (0,4):a.rect((7,8,24,27),'red');a.oval((6,5,25,12),'gold');a.oval((9,6,22,10),'red');a.oval((13,7,19,9),'paper');a.line([(9,13),(9,25)],'gold');a.line([(22,13),(22,25)],'paper')
  elif i in (3,5):a.poly([(3,12),(24,10),(29,25),(8,29)],'teal');a.line([(7,15),(23,13),(25,23),(10,26),(7,15)],'gold');a.poly([(16,16),(21,20),(17,23),(12,20)],'paper');a.line([(5,27),(8,29),(7,31)],'wood')
  else:
   a.rect((3,4,28,28),'gold' if i==2 else 'red');a.rect((5,6,26,26),'teal');
   if i in (1,23):a.poly([(16,7),(24,16),(16,25),(7,16)],'gold');a.poly([(16,11),(20,16),(16,21),(12,16)],'paper')
   elif i==2:
    for y in range(8,26,3):a.line([(6,y),(25,y)],'gold')
   else:
    for x,y in [(6,8),(16,8),(6,18),(16,18)]:a.rect((x,y,x+8,y+7),'paper' if x==y-2 else 'gold');a.line([(x,y),(x+8,y+7)],'wood')
   for x in range(4,29,3):a.line([(x,29),(x,31)],'paper')
 elif i in (6,7):
  a.plank(1,2,29,2)
  for x in range(4,29,4):
   if i==6:a.poly([(x,5),(x+3,5),(x+2,28),(x-1,26)],'red');a.line([(x,7),(x,24)],'gold')
   else:
    for y in range(6,30,4):a.oval((x,y,x+1,y+2),'gold' if y%8 else 'teal')
 elif i in (9,10,11):
  if i==9:
   a.oval((4,6,27,25),'paper')
   for x in range(7,25,3):a.line([(x,8),(x-2,22)],'clay')
   a.line([(25,20),(28,26),(23,30)],'paper')
  elif i==10:a.plank(6,4,20,3);a.plank(6,25,20,3);a.rect((9,8,23,24),'red');
  else:a.line([(16,2),(16,29)],'wood',2);a.oval((7,20,25,25),'gold');a.poly([(15,5),(22,18),(10,18)],'paper')
 elif i==12:a.oval((3,4,29,29),'wood');a.oval((6,7,26,26),'paper');a.line([(9,22),(14,12),(20,23),(24,13)],'red');a.rect((13,1,19,5),'wood');a.line([(21,9),(29,1)],'metal')
 elif i==13:a.woven(3,15,26,14);a.d.arc((4,3,28,24),180,360,fill=P['wood'],width=2);a.oval((7,11,14,18),'red');a.rect((18,8,22,18),'paper');a.line([(22,13),(27,7)],'metal')
 elif i==14:a.rect((8,6,23,28),'dark');a.rect((8,3,23,8),'gold');a.line([(11,10),(11,24)],'clay');a.line([(25,11),(27,30)],'metal')
 elif i==15:a.oval((4,7,23,24),'gold');a.oval((8,10,19,21),'paper');a.rect((17,18,28,23),'gold');
 elif i==16:a.oval((3,20,12,29),'gold');a.oval((16,20,25,29),'gold');a.line([(7,21),(23,2)],'metal',2);a.line([(21,21),(7,2)],'metal',2);a.dot(14,12,'gold')
 elif i in (17,18):
  a.line([(16,0),(16,5),(4,10),(28,10),(16,5)],'wood');a.poly([(9,9),(4,13),(1,20),(7,22),(10,17),(8,29),(25,29),(23,17),(28,22),(31,20),(26,13),(21,9)],'paper' if i==17 else 'purple');a.line([(16,12),(16,27)],'gold');a.line([(10,27),(23,27)],'clay')
 elif i==19:a.oval((3,12,28,27),'paper');a.line([(7,17),(23,13)],'clay',2);a.line([(7,23),(25,18)],'clay');a.rect((23,23,27,31),'paper')
 elif i==20:a.rect((6,17,25,27),'paper');a.oval((6,10,25,21),'paper');a.line([(7,23),(24,23)],'gold');
 elif i==21:
  for x,y in [(2,10),(16,14)]:a.poly([(x,y+13),(x,y+5),(x+7,y),(x+11,y+1),(x+10,y+13)],'dark');a.line([(x+2,y+8),(x+8,y+7)],'gold')
 elif i==22:a.line([(4,14),(6,3),(25,3),(28,16)],'wood',2);a.rect((4,14,28,29),'dark');a.poly([(4,14),(28,14),(24,22),(8,22)],'wood');a.rect((14,20,18,25),'gold')
 else:a.oval((1,18,30,28),'gold');a.oval((8,8,24,24),'gold');a.line([(9,20),(23,20)],'dark',2);a.line([(11,11),(11,16)],'light')
 if i==4:
  a=Art(32,32);a.oval((3,13,28,27),'teal');a.rect((7,13,25,26),'teal');a.oval((23,13,29,27),'gold');a.oval((25,16,27,24),'teal');a.line([(8,16),(21,16)],'paper');a.line([(8,23),(21,23)],'paper')
 if i==5:
  a=Art(32,32);a.rect((4,12,28,28),'red');a.rect((4,9,28,15),'paper');a.line([(4,22),(28,22)],'gold');a.line([(12,13),(12,27)],'gold');a.line([(21,13),(21,27)],'gold')
 if i==23:
  a.poly([(3,7),(10,7),(11,23),(23,23),(23,7),(28,7),(28,28),(3,28)],'wood');a.line([(5,10),(8,10),(8,25),(25,25)],'paper')
 return a.im

def plant(i,f):
 a=Art(32,40);a.shadow(16,37,24);t=math.sin(f*math.tau/12);bend=round(t)
 if i in (11,12):
  for x in (4,27):a.rect((x,4,x+1,38),'wood')
  for y in (7,18,29):a.line([(4,y),(28,y)],'gold')
 if i in (13,14):a.pot(16,38,17,12,0,'clay')
 base=28 if i in (13,14) else 37
 if i in (19,20,24):
  for n in range(9):
   angle=math.pi+ n*math.pi/8;dx=round(math.cos(angle)*(13 if i!=19 else 10));dy=round(math.sin(angle)*20)-3
   a.leaf(16,base,dx+bend,dy,'leaf' if n%2 else 'green');a.line([(16,base),(16+dx+bend,base+dy)],'deep')
   if i==24:
    for q in (.35,.6,.8):a.leaf(16+dx*q,base+dy*q,4,-2,'leaf');a.leaf(16+dx*q,base+dy*q,-4,-1)
 elif i in (22,23):
  for x,y in [(8,28),(23,31),(16,20)]:a.oval((x-7+bend,y-3,x+6+bend,y+3),'green');a.line([(x,y),(x+5,y-2)],'leaf')
  if i==23:
   for n in range(7):a.leaf(16,20,math.cos(n*math.tau/7)*7,math.sin(n*math.tau/7)*5,'paper');a.oval((14,18,18,21),'gold')
 else:
  for n in range(5):
   x=5+n*5;top=8+((n*7+i*3)%11);xx=x+bend;a.line([(16,base),(xx,top)],'green')
   if i in (0,1,3,18):
    for k in range(4):
     y=top+k*3;a.leaf(xx,y,-3,-2,'gold' if i<4 else 'purple');a.leaf(xx,y,3,-2,'gold' if i<4 else 'purple')
    if i==1:a.line([(xx-3,top),(xx-5,top-5)],'gold');a.line([(xx+3,top),(xx+5,top-5)],'gold')
   elif i==4:
    a.line([(xx,base),(xx,top)],'leaf',3)
    for y in range(top,base,5):a.line([(xx-1,y),(xx+1,y)],'deep')
    a.leaf(xx,top,5,-5)
   elif i==21:
    for dx in (-5,-2,2,5):a.line([(xx,top+5),(xx+dx,top)],'leaf')
   else:
    for k in range(3):
     y=top+k*5;a.leaf(xx,y,-4,-3,'leaf');a.leaf(xx,y+2,5,-3,'green')
    if i in (5,6,7,8,9,10,11,12):
     col={5:'paper',6:'blue',7:'paper',8:'gold',9:'gold',10:'green',11:'red',12:'purple'}[i]
     if i in (8,9,10):a.line([(xx,top+7),(xx+3,top+12)],col,2)
     else:a.oval((xx-2,top-2,xx+2,top+2),col,None);a.dot(xx,top,'gold')
   a.leaf(x,base-8,-4,-5,'leaf')
 # Leaves change one pixel at tips while soil and roots remain fixed.
 return a.im

def animal(i,f):
 # Faceless profiles. Animated appendages only, feet keep an explicit baseline.
 w,h=(64,56) if i in (0,1,3,7,8) else (64,40) if i<12 else (32,32)
 a=Art(w,h);cx=w//2;ground=h-3;a.shadow(cx,ground,w-7);s=round(math.sin(f*math.tau/12));col='gold' if i in (0,1,9,10,13,17) else 'paper' if i in (5,6,10,22) else 'wood'
 if i<20:
  if i<12:
   by=ground-14 if i<9 else ground-18
   for x,off in [(cx-13,0),(cx-8,2),(cx+7,0),(cx+12,2)]:a.line([(x,by),(x+off,ground-1)],'dark',3);a.line([(x+off-1,ground),(x+off+2,ground)],'ink')
   a.oval((cx-19,by-13,cx+13,by+3),col);a.line([(cx-15,by-9),(cx+7,by-10)],'light')
   neck=16 if i in (0,1) else 8 if i in (2,3,9,10,11) else 3
   a.poly([(cx+7,by-5),(cx+10,by-neck-7),(cx+15,by-neck-6),(cx+17,by),(cx+9,by+2)],col)
   a.oval((cx+9,by-neck-10,cx+24,by-neck-3),col);a.poly([(cx+12,by-neck-9),(cx+11+s,by-neck-15),(cx+15,by-neck-11)],col)
   a.line([(cx-18,by-8),(cx-23,by-6+s),(cx-22,by+1+s)],'dark',2)
   if i in (0,1):
    for x in ([cx-3] if i==0 else [cx-10,cx+2]):a.oval((x-7,by-21,x+7,by-5),col);a.line([(x-3,by-17),(x,by-18)],'light')
   if i in (2,3):a.line([(cx+10,by-neck-7),(cx+6,by-5)],'ink',2);a.line([(cx+17,by-neck-8),(cx+23,by-neck-7)],'gold')
   if i in (4,5,8,9,10,11):
    if i==5:a.d.arc((cx+7,by-16,cx+20,by-3),30,340,fill=P['gold'],width=2)
    else:
     leng=14 if i in (10,11) else 7
     for x in (cx+13,cx+17):a.line([(x,by-neck-9),(x-3,by-neck-leng),(x-2,by-neck-leng-3)],'stone',2)
   if i in (5,6):
    for x,y in [(cx-13,by-10),(cx-4,by-13),(cx+4,by-9)]:a.oval((x-4,y-3,x+4,y+3),'paper');a.line([(x,y-2),(x+2,y-2)],'stone')
   if i==5:a.d.arc((cx+7,by-18,cx+22,by-2),15,350,fill=P['gold'],width=3);a.d.arc((cx+10,by-14,cx+19,by-5),20,325,fill=P['dark'])
   if i==3:
    a.line([(cx+9,by-neck-7),(cx+5,by-2)],'ink',3);a.line([(cx-18,by-9),(cx-23,by+5+s)],'ink',3)
   if i in (7,8):
    a.line([(cx+10,by-neck-8),(cx+5,by-neck-13),(cx+4,by-neck-17)],'paper' if i==7 else 'stone',2);a.line([(cx+18,by-neck-8),(cx+23,by-neck-13),(cx+23,by-neck-16)],'paper' if i==7 else 'stone',2)
   if i in (7,8):a.oval((cx-12,by-10,cx-4,by-2),'ink' if i==7 else 'wooddark',None)
  elif i<19:
   a.oval((7,14,24,27),col);a.oval((18,8,29,19),col);a.line([(11,25),(9,28),(15,28)],'dark',2);a.line([(22,23),(24,28),(28,28)],'dark',2)
   ears=15 if i==16 else 11 if i in (15,17) else 7 if i==13 else 4
   for x in (20,25):a.poly([(x,11),(x-1+s,11-ears),(x+3+s,12-ears),(x+3,12)],col)
   if i in (12,13):a.poly([(8,18),(1,13+s),(1,23+s),(10,26)],col);a.line([(2,17+s),(2,21+s)],'paper',2)
   elif i in (14,17):a.line([(8,23),(2,24),(1,18+s)],'dark',2)
   elif i==18:
    a.oval((5,13,23,27),'wooddark');a.oval((20,17,30,24),'clay')
    for x in range(7,22,3):a.line([(x,16),(x-3,11+s)],'ink')
  else:
   for x in (7,24):a.oval((x-2,24,x+2,29),'gold')
   a.oval((4,11,27,27),'deep');a.oval((8,10,23,23),'green');a.line([(9,16),(22,16)],'gold');a.line([(15,11),(15,23)],'gold');a.oval((25,17+s,31,23+s),'gold')
 else:
  a.line([(8,30),(25,30)],'wood',2)
  for x in (14,20):a.line([(x,23),(x,29)],'gold')
  a.oval((8,12,24,26),'paper' if i==22 else 'wood');a.oval((17,6,27,16),'paper' if i==22 else 'gold');a.poly([(26,11),(31,13),(26,14)],'gold');a.poly([(11,17),(2,24+s),(13,23)],'wooddark');a.line([(14,15),(19+s,23)],'dark',2)
  if i==20:a.rect((4,28,29,30),'wood');a.line([(16,30),(16,32)],'wood')
  if i==21:
   for x,y in [(18,5),(21,3),(24,4)]:a.line([(21,8),(x+s,y)],'clay',2)
   a.line([(13,17),(18+s,22)],'paper');a.line([(12,20),(17+s,25)],'paper')
  if i==23:a.poly([(18,8),(18,3),(21,5),(23,2),(26,7)],'red');a.line([(25,15),(24,18)],'red',2)
  if i==24:
   a.oval((0,1,18,27),'green');a.oval((3,4,14,23),'teal');
   for x,y in [(5,8),(10,5),(4,17),(11,16)]:a.oval((x+s,y,x+3+s,y+4),'gold');a.dot(x+1+s,y+2,'deep')
   a.oval((16,17,27,27),'teal');a.line([(24,21),(24,9),(28,7)],'teal',3)
 return a.im

def marine(i,f):
 a=Art(32,32);s=round(math.sin(f*math.tau/12)*2)
 if i in (0,2,3,4,5,7):
  top=8 if i in (2,3,4) else 11;bottom=24 if i in (2,3,4) else 21
  a.poly([(6,16),(13,top),(23,top+2),(29,16),(23,bottom-2),(13,bottom)],'teal' if i!=5 else 'clay');a.poly([(8,16),(1,10+s),(2,22+s)],'blue');a.line([(13,top+2),(23,top+3)],'leaf');a.poly([(16,top),(18,top-4),(22,top+1)],'deep')
  if i==2:
   a.poly([(17,9),(22,4),(21,10)],'deep');a.poly([(18,23),(23,28),(22,21)],'deep');a.line([(10,17),(26,17)],'metal')
  if i==3:
   for x,y in [(14,14),(19,18),(24,16)]:a.dot(x,y,'gold')
  if i==5:
   for x in range(12,25,4):a.line([(x,top+2),(x-4,2+s)],'paper');a.line([(x,20),(x-3,29+s)],'paper')
  if i==7:a.rect((25,9,29,23),'teal');a.line([(28,10),(28,22)],'leaf')
 elif i==1:
  for x,y in [(5,9),(17,7),(9,20),(21,19)]:a.poly([(x,y),(x+6,y-2),(x+10,y),(x+6,y+2)],'blue');a.poly([(x+1,y),(x-2,y-2+s),(x-2,y+2+s)],'teal')
 elif i==6:a.poly([(3,16),(14,7),(26,16),(18,21),(16,29),(13,21)],'teal');a.line([(15,8),(15,20)],'blue');a.line([(16,24),(19+s,31)],'deep')
 elif i==8:
  pts=[(2+x,16+round(math.sin((x+f)*.3)*5)) for x in range(28)];a.line(pts,'teal',4);a.line(pts,'blue');a.oval((24,pts[-1][1]-2,31,pts[-1][1]+3),'teal')
 elif i==9:a.line([(14,23),(18,28),(24,25),(23,21),(19,22),(19,14),(14,9),(15,5),(23,5)],'gold',3);a.line([(13,11),(10+s,15),(14,17)],'clay');a.dot(22,5,'light')
 elif i in (10,11,12):
  if i==11:a.poly([(9,15),(16,2),(24,15),(21,19),(11,19)],'paper');a.line([(15,6),(13,12)],'clay')
  else:a.oval((5,4,27,20),'purple' if i==10 else (111,174,183,200));a.line([(9,8),(14,6)],'light')
  for n in range(5):a.line([(8+n*4,18),(7+n*4+s,23),(9+n*4-s,29)],'purple' if i==10 else 'paper',2 if i==10 else 1)
 elif i in (13,14,15,22):
  for side in (-1,1):
   for n in range(3):a.line([(16+side*6,16+n*2),(16+side*12,14+n*5+s)],'clay')
  a.oval((8,12,24,23),'clay');a.line([(11,14),(18,13)],'gold')
  if i in (13,14):
   for x in (4,27):a.line([(x,17),(x,9+s)],'clay',2);a.oval((x-3,3+s,x+3,10+s),'red');a.line([(x,3+s),(x,7+s)],'ink')
  if i in (14,15):a.poly([(11,21),(22,21),(20,27),(16,31),(12,27)],'clay');a.line([(13,25),(20,25)],'gold')
  if i==22:a.oval((9,7,25,24),'paper');a.d.arc((12,10,23,21),0,315,fill=P['wood'],width=2)
 elif i==16:
  a.oval((7,9,24,25),'green');a.oval((10,11,22,22),'deep');a.line([(16,12),(16,22)],'gold');a.line([(11,17),(21,17)],'gold')
  for x,y,dx,dy in [(9,13,-6,-5+s),(23,13,6,-5+s),(10,23,-5,5-s),(23,23,5,5-s)]:a.leaf(x,y,dx,dy,'leaf')
  a.oval((25,14,31,20),'leaf')
 elif i in (17,18):
  if i==17:
   pts=[]
   for n in range(10):r=12 if n%2==0 else 5;t=n*math.tau/10-math.pi/2;pts.append((16+math.cos(t)*r,16+math.sin(t)*r))
   a.poly(pts,'clay');a.oval((14,14,18,18),'gold')
   for dx,dy in [(0,-7),(6,-2),(-6,-2),(4,6),(-4,6)]:a.dot(16+dx+s//2,16+dy,'paper')
  else:
   for n in range(14):t=n*math.tau/14;a.line([(16,16),(16+math.cos(t)*(12+s//2),16+math.sin(t)*(12+s//2))],'purple')
   a.oval((9,9,23,23),'purple');a.dot(14,12,'clay')
 elif i in (19,20,21):
  if i==21:a.poly([(5,25),(8,19),(8,11),(14,3),(21,9),(26,24),(21,28)],'paper');a.d.arc((10,10,23,25),0,310,fill=P['clay'],width=2);a.line([(9,26),(23+s,26)],'gold')
  else:
   a.oval((4,16,28,29),'stone');a.oval((5,4+s,27,21+s),'paper');
   for x in (8,13,18,23):a.line([(16,21+s),(x,8+s)],'clay')
   if i==20:a.oval((12,21,18,26),'white');a.dot(14,22,'light')
 elif i==23:a.oval((7,13,25,25),'green');a.oval((8,9,24,19),'leaf');a.line([(8,23),(3,27),(9,28)],'deep',2);a.line([(24,23),(29,27),(23,28)],'deep',2);a.line([(7,27),(4+s,29)],'green',2)
 else:
  for x,dx in [(15,-12),(17,12)]:a.leaf(x,13,dx,-5-s,'paper');a.leaf(x,15,dx,7+s,'blue')
  a.line([(16,6),(16,27)],'teal',2);a.oval((14,4,18,9),'green')
 return a.im

def architecture(i):
 w,h=(64,64) if i in (0,1,2,3,12,13,14,17) else (32,48)
 a=Art(w,h);m=w//2;a.shadow(m,h-3,w-3)
 if i in (0,1,2,12):
  for x in (3,w-13):a.rect((x,14,x+10,h-4),'clay');a.rect((x-2,h-8,x+12,h-4),'gold')
  if i==0:a.poly([(3,18),(m,1),(w-3,18),(w-13,22),(m,10),(13,22)],'clay');a.line([(6,17),(m,4),(w-6,17)],'light')
  elif i==1:
   a.oval((3,1,w-3,41),'clay');a.oval((13,9,w-13,36),(0,0,0,0),None);a.rect((14,24,w-14,42),(0,0,0,0),None);a.line([(6,16),(10,9),(m,4),(w-10,9)],'light')
  else:a.rect((1,5,w-2,17),'clay');a.line([(3,7),(w-4,7)],'light');a.line([(3,14),(w-4,14)],'dark')
  if i==12:
   for x in (20,38):a.rect((x,18,x+5,h-6),'clay');a.rect((x-3,16,x+8,21),'gold')
 elif i in (3,4):
  for x in ([12,44] if i==3 else [10]):
   a.rect((x,12,x+8,h-8),'paper');a.line([(x+2,14),(x+2,h-10)],'light');a.rect((x-4,7,x+12,13),'gold');a.rect((x-4,h-8,x+12,h-4),'clay')
   for xx in (x-3,x+9):a.oval((xx,8,xx+4,12),'clay')
 elif i==5:a.oval((2,14,30,44),'teal');a.rect((2,31,30,43),'teal');a.line([(6,28),(7,23),(13,17)],'blue',2);a.rect((0,40,31,46),'clay');a.rect((14,9,17,15),'gold')
 elif i in (6,7,24):
  a.rect((6,10,26,46),'clay');a.rect((3,7,29,12),'gold');a.rect((3,42,29,47),'dark');a.line([(8,14),(8,39)],'light')
  if i==6:
   for x in (10,19):a.rect((x,14,x+4,29),'ink');a.line([(x,21),(x+4,21)],'wood')
   a.rect((4,3,28,8),'clay')
  elif i==7:
   a.rect((2,28,30,36),'gold')
   for x in range(4,29,4):a.line([(x,28),(x,34)],'dark')
   a.oval((7,0,25,13),'teal');a.rect((7,8,25,11),'teal')
  else:
   for y in (18,26,34):a.line([(7,y),(25,y)],'dark');a.line([(15,y),(15,y+7)],'dark')
 elif i in (8,9,10,11,20,21):
  a.rect((3,8,29,44),'clay');a.oval((3,1,29,22),'clay');a.rect((6,11,26,42),'wooddark');a.oval((6,4,26,23),'wooddark');a.rect((6,15,26,42),'wooddark')
  if i==8:
   for x in range(7,26,4):a.line([(x,9),(x,39)],'wood');
   for y in range(12,41,4):a.line([(7,y),(25,y)],'gold')
  elif i in (9,10,11):
   for x in range(7,26,4):a.line([(x,16),(x,41)],'wood')
   a.line([(16,6),(16,42)],'ink');a.rect((8,26,11,29),'gold');a.rect((21,26,24,29),'gold')
   if i==9:a.line([(7,22),(15,22)],'gold');a.line([(17,22),(25,22)],'gold')
   if i==11:
    for x in (10,22):
     for y in (18,23,34,39):a.dot(x,y,'gold')
  elif i==20:
   a.rect((7,18,25,41),'teal');
   for y in range(20,40,5):
    for x in range(8,24,5):a.poly([(x,y+2),(x+2,y),(x+4,y+2),(x+2,y+4)],'gold')
  else:a.plank(5,25,23);a.plank(5,39,23)
 elif i in (13,14):
  for n in range(6):
   y=10+n*8;x=20-n*3;a.rect((x,y,w-4,y+8),'stone' if i==13 else 'wood');a.line([(x,y),(w-4,y)],'light')
  if i==14:a.line([(7,55),(24,5),(61,5),(61,54)],'wood',2)
 elif i==15:
  for x in (7,24):a.line([(x,2),(x,46)],'wood',2)
  for y in range(6,44,6):a.plank(7,y,17,2)
 elif i in (16,17,18):
  a.rect((1,21,w-2,h-4),'clay');a.line([(1,25),(w-2,25)],'light');a.line([(1,h-8),(w-2,h-8)],'dark')
  for y in range(29,h-8,8):
   for x in range(2,w-2,12):a.line([(x+(4 if y%16 else 0),y),(x+(4 if y%16 else 0),y+6)],'dark')
  if i==17:
   for x in range(2,w-3,13):a.rect((x,14,x+7,23),'clay');a.line([(x+1,15),(x+6,15)],'light')
  elif i==18:a.oval((1,10,30,31),'clay');a.line([(5,14),(16,12),(25,15)],'light')
 else:
  if i==19:
   a.rect((2,4,30,46),'wood');a.rect((4,6,28,44),(0,0,0,0),None)
   for n in range(-30,40,6):a.line([(max(5,n),max(7,7-n)),(min(27,n+30),min(43,37-n))],'gold')
   for y in range(10,43,6):a.line([(5,y),(27,y)],'wood')
  elif i==22:a.rect((10,2,20,31),'clay');a.poly([(10,29),(20,29),(29,35),(29,40),(16,36),(10,36)],'clay');a.line([(13,4),(13,30),(26,36)],'light')
  else:
   for x in (4,21):a.line([(x,2),(x,34),(x+7,34),(x,20)],'wood',3);a.rect((x-2,1,x+3,6),'gold')
 return a.im

def street(i):
 a=Art(48,48);a.shadow(24,45,43)
 if i in (0,1,2,11):
  for x in ([8,38] if i==2 else [23]):a.rect((x,5,x+2,46),'wood')
  if i==0:
   a.poly([(5,8),(37,8),(43,13),(37,18),(5,18)],'wood');a.poly([(8,23),(34,23),(34,31),(8,31),(3,27)],'wood');a.line([(11,12),(30,12)],'gold')
  elif i==1:a.line([(24,6),(43,6),(43,11)],'wood',2);a.rect((28,12,46,30),'gold');a.oval((32,16,42,26),'clay');a.line([(28,30),(46,30)],'wood')
  elif i==2:a.rect((5,7,43,32),'wood');a.rect((9,11,39,28),'paper');a.rect((12,13,22,24),'gold');a.line([(25,16),(35,16)],'clay');a.line([(25,21),(35,21)],'clay')
  else:a.oval((15,16,32,35),'stone');a.rect((15,25,32,45),'stone');a.line([(20,27),(27,27)],'paper');a.line([(20,31),(24,31)],'paper')
 elif i in (3,4,5,6,7,8):
  if i==3:
   a.rect((7,30,41,42),'wood');a.line([(24,29),(24,8)],'gold',2);a.line([(9,12),(39,12)],'gold')
   for x in (10,37):a.line([(x,12),(x-6,26),(x+6,26),(x,12)],'gold');a.oval((x-6,25,x+6,29),'gold')
  elif i in (4,7):
   a.rect((4,28,44,43),'stone');a.oval((4,21,44,34),'stone');a.oval((8,24,40,30),'water');a.line([(11,26),(21,26)],'paper')
   if i==4:a.rect((31,8,41,27),'stone');a.line([(34,14),(27,14),(27,20)],'metal',2)
  elif i in (5,6):
   a.oval((5,25,43,45),'clay');a.oval((5,21,43,36),'gold');a.oval((10,24,38,32),'ink')
   for x in (8,37):a.rect((x,8,x+2,29),'wood')
   a.plank(7,8,34,3);a.line([(24,11),(24,28)],'gold');a.oval((20,27,29,31),'wood')
   if i==5:a.poly([(3,10),(24,0),(45,10),(41,14),(24,5),(7,14)],'red');a.line([(6,10),(24,2),(42,10)],'gold')
   else:a.wheel(37,17,7,0)
  else:a.rect((18,12,27,43),'teal');a.rect((13,40,33,45),'metal');a.line([(22,19),(11,19),(11,25)],'metal',3);a.line([(25,14),(35,8),(41,14)],'wood',2)
 elif i in (9,10):
  a.rect((3,21,44,41),'stone');a.rect((6,24,41,38),'ink')
  for x in range(8,42,5):a.line([(x,25),(x,37)],'metal',2)
  if i==9:a.line([(6,25),(40,25)],'paper');a.rect((4,18,43,24),'stone')
 elif i in (12,13,14,15):
  xs=[8,38] if i!=12 else [24]
  for x in xs:a.rect((x,15,x+3,45),'wood' if i!=12 else 'stone');a.oval((x-1,12,x+4,18),'gold')
  if i!=12:
   for y in (24,36):a.plank(6,y,37,3)
   if i==14:a.line([(10,38),(38,26)],'gold',2);a.dot(35,29,'metal')
   if i==15:
    for x in range(12,36,6):a.poly([(x,19),(x+2,16),(x+4,19),(x+4,41),(x,41)],'wood')
 elif i==16:a.rect((9,35,14,46),'stone');a.rect((35,35,40,46),'stone');a.rect((4,29,44,37),'stone');a.line([(6,30),(42,30)],'paper')
 elif i in (17,18):
  for x in ([24] if i==17 else [5,41]):a.rect((x,13,x+2,46),'wood')
  a.poly([(2,18),(11,5),(35,5),(46,18),(41,22),(35,18),(29,22),(23,18),(17,22),(11,18),(5,22)],'gold');
  for x in (10,22,34):a.poly([(x,7),(x+4,7),(x+8,18),(x+3,21)],'paper')
  if i==18:a.plank(3,32,41,10);a.line([(6,42),(6,47)],'wood',2);a.line([(42,42),(42,47)],'wood',2)
 elif i==19:
  for x,y in [(12,26),(34,28),(23,41)]:a.woven(x-7,y-7,14,10);a.oval((x-7,y-10,x+7,y-4),'gold');a.oval((x-5,y-9,x+5,y-5),'red')
 elif i==20:
  for x,y in [(13,34),(33,36),(24,44)]:a.poly([(x-5,y-20),(x+5,y-20),(x+4,y-16),(x+9,y-6),(x+7,y),(x-7,y),(x-9,y-6),(x-4,y-16)],'paper');a.line([(x-5,y-16),(x+5,y-16)],'wood',2)
 elif i==21:
  for x,y in [(3,26),(27,26),(15,8)]:a.rect((x,y,x+18,y+18),'wood');a.line([(x+2,y+2),(x+16,y+16)],'gold');a.line([(x+16,y+2),(x+2,y+16)],'gold');a.rect((x+1,y+1,x+17,y+17),'wooddark');a.line([(x+2,y+2),(x+16,y+16)],'wood',2)
 elif i==22:
  for x,y in [(8,37),(20,38),(32,38),(14,29),(26,29),(20,21)]:a.rect((x,y-4,x+11,y+4),'wood');a.oval((x,y-4,x+7,y+4),'gold');a.dot(x+3,y,'wooddark')
 elif i==23:a.rect((22,2,25,46),'wood');a.line([(23,3),(39,3),(40,12)],'ink');a.poly([(33,13),(46,13),(45,29),(39,33),(34,29)],'gold');a.line([(36,16),(43,16)],'light');a.line([(39,14),(39,29)],'wood')
 else:a.line([(31,3),(15,34)],'wood',3);a.poly([(12,28),(22,32),(19,46),(4,40)],'gold');
 return a.im

def workshop(i,f):
 a=Art(64,64);a.shadow(32,59,59);t=f*math.tau/12;s=round(math.sin(t)*2)
 if i in (0,1,3,4,6,7,10,11,12,23,24):
  if i in (6,7,24):
   a.rect((27,12,35,61),'wood');r=24
   if i==7:
    for n in range(4):
     ang=t+n*math.pi/2;pts=[]
     for rad,side in [(6,-3),(26,-3),(26,6),(6,3)]:pts.append((32+math.cos(ang)*rad-math.sin(ang)*side,30+math.sin(ang)*rad+math.cos(ang)*side))
     a.poly(pts,'paper');a.line([(32,30),(32+math.cos(ang)*26,30+math.sin(ang)*26)],'wood',2)
   else:
    a.wheel(32,30,r,t)
    for n in range(10):
     ang=t+n*math.tau/10;x=32+math.cos(ang)*22;y=30+math.sin(ang)*22;a.rect((x-3,y-2,x+3,y+2),'wood' if i==6 else 'clay')
  elif i==0:
   a.rect((27,33,34,57),'wood');a.oval((9,45,54,57),'wood');a.oval((8,29,55,40),'gold');a.pot(32,34,18+s,19,0,'clay');a.line([(16,35),(24,36)],'light');a.line([(41,34),(48,34)],'dark')
  elif i in (1,10,11):
   for x in (8,52):a.rect((x,34,x+3,59),'wood')
   a.plank(6,40,51);a.wheel(24,28,19 if i==1 else 14,t);a.line([(39,29),(51,22+s),(53,34)],'gold',2);a.rect((48,13,54,29),'paper' if i!=10 else 'gold');a.line([(24,28),(50,21+s)],'paper')
  elif i in (3,4):
   a.plank(6,35,52);a.rect((10,40,14,60),'wood');a.rect((49,40,53,60),'wood')
   if i==4:a.oval((14,5,49,40),'stone');a.oval((18,9,45,36),'metal');a.line([(32,22),(32+math.cos(t)*15,22+math.sin(t)*15)],'white');a.line([(48,23),(56,23+s),(56,32+s)],'wood',2)
   else:a.line([(10,25),(53,25)],'metal',3);a.oval((21,16,42,34),'wood');a.line([(24,21+s),(39,21+s)],'gold');a.line([(31,36),(23,55),(44,55)],'wood',2)
  elif i==12:a.oval((8,33,56,54),'stone');a.oval((8,27,56,43),'gold');a.oval((27,32,37,38),'wooddark');a.line([(32+math.cos(t)*18,35+math.sin(t)*5),(32+math.cos(t)*18,23+math.sin(t)*5)],'wood',3)
  else:
   a.line([(8,53),(51,10)],'wood',5)
   for k in range(6):
    x=11+k*7;y=50-k*7;a.oval((x-5,y-5+s,x+5,y+5+s),'gold');a.line([(x-4,y),(x+4,y)],'wood')
   a.line([(3,56),(10,44)],'wood',2);a.line([(52,16),(59,23)],'wood',2)
 elif i==2:
  for x in (7,53):a.rect((x,5,x+3,60),'wood')
  a.plank(6,5,52);a.plank(6,53,52)
  for x in range(12,52,3):a.line([(x,10),(x,54)],'paper')
  a.rect((12,31,51,51),'red');a.rect((15,34,48,48),'gold');a.poly([(32,34),(43,41),(32,48),(21,41)],'teal');a.rect((26+s*5,23,37+s*5,26),'wood');a.line([(12,27),(51,27)],'gold')
 elif i in (5,16,20,21):
  a.rect((8,33,55,58),'dark');a.oval((9,14,54,53),'clay');a.rect((10,36,53,56),'clay');a.oval((21,32,43,53),'ink');a.flame(32,50,f)
  for y in (25,32,53):a.line([(12,y),(51,y)],'dark')
  if i==5:a.poly([(6,39),(0,31),(3,20+s),(15,23),(19,34)],'wood');a.line([(5,23),(12,26)],'gold')
  if i==16:a.oval((10,12,53,24),'wood');a.oval((14,14,49,21),'purple');a.steam(31,14,f)
  if i==20:a.line([(32,39),(58,24)],'metal',2);a.oval((28,35,36,43),'gold')
  if i==21:a.rect((42,4,50,22),'clay');a.steam(45,8,f)
 elif i in (8,9,19):
  for x in (7,53):a.rect((x,6,x+3,60),'wood')
  a.plank(7,10,48);a.plank(7,53,48);a.line([(31,3),(31,39+s)],'metal',3);a.line([(19,5),(43,5)],'wood',3)
  if i!=19:
   a.woven(14,30,35,23,'wood');a.rect((13,28+s,50,32+s),'gold');a.line([(46,51),(57,51),(57,58)],'gold');a.pot(57,63,10,7,0,'clay')
   if i==9:
    a.rect((16,40,47,49),'purple');a.line([(18,44),(45,44)],'clay');a.rect((29,50,35,59),'wood');a.line([(32,56),(47,61)],'purple',2)
  else:
   for x in (14,24,34,44):a.line([(x,14),(x,36+s)],'paper',3)
   a.pot(32,59,35,15,0,'gold');a.steam(32,39,f)
 elif i in (13,14,15):
  a.plank(5,31,54,6)
  for x in (8,51):a.rect((x,37,x+3,60),'wood')
  if i==13:
   a.poly([(11,15),(45,15),(40,31),(17,31)],'wood');a.oval((16,17,41,23),'gold');a.wheel(42,42,10,t);a.line([(13,21),(17,24+s)],'paper')
  elif i==14:
   a.rect((4,38,59,56),'ink');a.line([(32+s,6),(24+s,60)],'metal',3);a.line([(27+s,6),(39+s,6)],'wood',3);a.line([(19+s,60),(31+s,60)],'wood',3)
  else:
   a.rect((18,18,42,31),'metal');a.rect((17,24,25,31),(0,0,0,0),None);a.wheel(42,23,6,t);a.line([(21,23),(21,31+s)],'metal');a.rect((11,29,31,32),'paper');a.line([(14,37),(36,55),(19,55),(41,37)],'wood')
 elif i==17:
  for x in (7,54):a.rect((x,3,x+2,61),'wood')
  a.plank(6,4,51);a.plank(6,55,51);a.poly([(19,11),(26,13),(38,11),(47,18),(43,26),(46,44),(37,50),(27,48),(16,49),(19,33),(14,22)],'clay');a.line([(21,17),(22+s,40)],'gold');
  for x,y in [(19,11),(46,18),(16,49),(37,50)]:a.line([(x,y),(7 if x<30 else 55,y)],'paper')
 else:
  a.woven(4,32,54,24,'wood');a.oval((5,28,57,40),'wood');a.oval((8,30,54,37),'paper');
  if i==18:a.rect((14+s,18,45+s,33),'wood');a.rect((17+s,21,42+s,30),'paper');a.line([(18+s,24),(41+s,24)],'stone')
  else:a.line([(17,16),(25+s,34)],'wood',3);a.line([(46,14),(38-s,34)],'wood',3);a.oval((18,30,43,37),'light')
 return a.im

def transport(i):
 a=Art(64 if i<8 else 40,48);w=a.im.width;a.shadow(w//2,44,w-3)
 if i<7:
  if i==6:
   a.line([(6,15),(46,32),(60,29)],'wood',2);a.poly([(9,18),(48,18),(40,34),(17,31)],'wood');a.wheel(16,38,7);a.line([(43,33),(47,44)],'wood',2)
  else:
   a.rect((5,20,48,35),'wood');a.line([(7,23),(46,23)],'gold');a.line([(7,29),(46,29)],'gold');a.line([(45,32),(62,35)],'wood',3);a.wheel(14,38,8);a.wheel(41,38,8)
   if i==1:
    a.oval((5,1,48,29),'paper');a.rect((5,13,48,24),'paper');a.line([(14,7),(14,22)],'clay');a.line([(39,7),(39,22)],'clay')
   elif i==2:a.rect((7,5,14,22),'wood');a.rect((39,5,46,22),'wood');a.plank(4,3,45);a.rect((17,18,34,24),'red');a.line([(25,8),(25,16)],'gold')
   elif i==3:
    a.poly([(7,20),(12,6),(37,3),(46,20)],'gold');
    for x in range(12,43,4):a.line([(x,9),(x-2,20)],'wood')
   elif i==4:
    for x in (14,35):a.oval((x-8,5,x+8,25),'wood');a.line([(x-7,10),(x+7,10)],'metal');a.line([(x-7,20),(x+7,20)],'metal')
   elif i==5:
    for x in (14,28,41):a.pot(x,23,11,16,0,'clay')
 elif i==7:
  a.line([(1,31),(62,31)],'wood',3);a.rect((16,14,47,34),'red');a.rect((20,17,43,29),'paper');a.poly([(13,14),(20,5),(43,5),(50,14)],'gold');a.line([(17,35),(17,43)],'wood',2);a.line([(46,35),(46,43)],'wood',2)
 elif i in (8,9,18):
  a.poly([(4,36),(9,15),(15,12),(21,18),(31,12),(35,16),(37,36)],'dark');a.oval((10,25,32,37),'red');a.line([(12,29),(30,29)],'gold')
  if i==8:a.rect((8,5,12,26),'wood');a.rect((30,5,34,26),'wood');a.poly([(5,6),(21,0),(37,6)],'paper')
  elif i==9:a.line([(12,15),(29,34)],'wood',3);a.line([(29,15),(12,34)],'wood',3)
  else:a.line([(12,14),(12,8),(16,8)],'gold',2);a.line([(28,17),(34,24),(31,40)],'wood',2)
 elif i in (10,14,16):
  if i==10:a.woven(1,19,15,22);a.woven(24,19,15,22);a.line([(9,20),(15,8),(26,8),(32,20)],'wood',2)
  elif i==14:a.woven(7,12,25,29);a.line([(10,14),(5,4),(31,4),(34,16)],'wood',2);a.line([(5,4),(5,44)],'wood',2)
  else:a.rect((3,17,37,42),'dark');a.rect((3,13,37,21),'wood');a.rect((8,14,11,40),'gold');a.rect((29,14,32,40),'gold');a.rect((17,20,23,26),'metal')
 elif i in (11,12,13,24):
  for x in (6,31):a.line([(x,4),(x,45)],'wood',3)
  a.rect((8,13,29,35),'paper' if i in (11,24) else 'wood');
  if i==13:a.line([(6,44),(3,42),(3,37)],'metal',2);a.line([(31,44),(36,42),(36,37)],'metal',2)
  if i==12:a.line([(9,7),(30,7),(22,0)],'gold')
  if i==24:a.line([(9,35),(30,44)],'wood',2);a.line([(30,35),(9,44)],'wood',2)
 elif i==15:
  a.line([(3,10),(18,7),(37,10)],'wood',3)
  for x in (5,34):a.line([(x,10),(x,31)],'gold');a.woven(x-4,28,9,14)
 elif i==17:a.rect((5,14,35,37),'red');a.oval((5,9,35,21),'paper');a.oval((8,11,32,18),'red');a.rect((9,16,12,38),'wood');a.rect((28,16,31,38),'wood')
 elif i==19:
  for x in (3,23):a.line([(x+5,5),(x+5,18)],'wood',2);a.line([(x+5,18),(x,32),(x+12,32),(x+5,18)],'metal',2);a.line([(x,34),(x+12,34)],'metal',2)
 elif i==20:a.line([(11,6),(27,6),(31,28),(22,36),(8,28),(11,6)],'wood',2);a.line([(9,20),(29,20)],'gold',2);a.oval((7,26,13,32),'metal');a.line([(10,31),(3,43),(34,43)],'wood')
 elif i==21:a.plank(2,8,35);a.line([(6,10),(6,45)],'wood',2);a.line([(32,10),(32,45)],'wood',2);a.line([(12,10),(10,31),(22,38),(27,26),(25,10)],'dark',3)
 elif i==22:a.line([(2,25),(38,25)],'wood',4);a.rect((5,20,9,31),'metal');a.rect((30,20,34,31),'metal')
 else:a.wheel(20,25,17);a.line([(21,25),(26,42)],'wood',2)
 return a.im

def coast(i):
 a=Art(64 if i in (0,1,2,3,4,12,13,18) else 32,64 if i in (2,12,13,18) else 40);w,h=a.im.size;m=w//2;a.shadow(m,h-3,w-4)
 if i<5:
  if i==3:
   for x in range(5,60,8):a.rect((x,12,x+6,35),'wood');a.oval((x,9,x+6,15),'gold')
   a.line([(5,17),(60,17)],'paper',2);a.line([(5,30),(60,30)],'paper',2)
  elif i==4:a.oval((3,9,60,36),'wood');a.oval((7,12,56,30),'wooddark');a.line([(10,26),(54,18)],'gold',2)
  else:
   y=h-17;a.poly([(2,y-3),(14,y+2),(49,y+2),(62,y-6),(55,y+10),(44,y+15),(17,y+15),(7,y+10)],'wood' if i!=0 else 'gold');a.poly([(7,y),(16,y+5),(47,y+5),(58,y-1),(48,y+10),(17,y+10)],'wooddark');a.line([(17,y+7),(45,y+7)],'gold')
   if i==1:a.line([(23,y+3),(23,y+10)],'gold',2);a.line([(40,y+3),(40,y+10)],'gold',2);a.line([(10,y+12),(48,y-7)],'wood',2)
   if i==2:a.line([(31,2),(31,y+10)],'wood',2);a.poly([(32,3),(56,34),(32,34)],'paper');a.line([(35,9),(51,31)],'gold');a.line([(6,y),(31,2),(57,y-3)],'gold')
 elif i==5:a.poly([(4,32),(9,7),(27,10),(29,34)],'paper');a.line([(8,15),(27,18)],'wood',2);a.line([(6,26),(28,28)],'wood',2);a.line([(15,10),(18,32)],'clay')
 elif i==6:
  for x in (6,19):a.line([(x,2),(x+4,26)],'wood',2);a.poly([(x+2,23),(x+7,23),(x+9,36),(x+3,37)],'gold')
 elif i==7:a.oval((12,2,20,10),'metal');a.line([(16,9),(16,31)],'metal',3);a.line([(7,16),(25,16)],'metal',2);a.line([(4,23),(7,31),(16,35),(25,31),(28,23)],'metal',3);a.poly([(2,25),(4,19),(8,25)],'metal');a.poly([(24,25),(28,19),(30,25)],'metal')
 elif i in (8,9):
  a.rect((10,12,22,36),'wood');a.oval((7,9,25,16),'gold');a.line([(9,26),(25,26)],'paper',2)
  if i==8:a.rect((3,12,29,17),'metal');a.rect((8,28,24,32),'metal')
 elif i in (10,11):
  a.oval((2,12,30,36),'gold' if i==10 else 'wood');a.oval((9,18,23,29),'wooddark');
  for n in range(3):a.d.ellipse((4+n*2,14+n,28-n*2,34-n),outline=P['paper'] if i==10 else P['gold'])
  a.line([(26,29),(31,34),(24,39)],'gold')
 elif i in (12,13):
  for x in (5,55):a.rect((x,3,x+3,h-2),'wood')
  a.plank(4,5,55);a.plank(4,48,55)
  if i==12:
   for x in range(10,55,5):a.line([(x,9),(x-3,45)],'paper')
   for y in range(12,47,5):a.line([(9,y),(54,y+2)],'gold')
  else:
   for x in (15,29,44):a.line([(x,8),(x,17)],'paper');a.poly([(x,15),(x-5,22),(x-3,36),(x,42),(x+4,35),(x+5,23)],'stone');a.line([(x-1,23),(x-1,34)],'paper')
 elif i==14:a.oval((2,14,30,37),'wood');a.woven(4,19,24,17);a.oval((9,15,23,24),'wooddark');a.oval((12,17,20,22),'ink')
 elif i==15:a.oval((6,21,26,36),'paper');a.rect((11,8,21,27),'red');a.poly([(10,8),(16,2),(22,8)],'gold');a.line([(8,33),(1,39)],'wood')
 elif i==16:a.line([(4,4),(27,4)],'wood',2);a.line([(16,4),(16,9)],'metal');a.poly([(10,10),(22,10),(23,25),(28,29),(4,29),(9,25)],'gold');a.oval((13,29,19,34),'wood');a.line([(11,15),(11,22)],'light')
 elif i==17:a.line([(16,1),(16,7)],'wood');a.poly([(8,9),(24,9),(27,14),(24,32),(8,32),(5,14)],'metal');a.rect((9,14,23,29),'gold');a.line([(16,14),(16,29)],'wood');a.line([(10,21),(22,21)],'light')
 elif i in (18,19):
  for x in (4,w-8):a.rect((x,5,x+3,h-2),'wood')
  for y in range(8,h-5,6):a.plank(2,y,w-5,5)
  if i==18:
   for x in (2,w-7):a.rect((x,1,x+4,10),'wood');a.oval((x,0,x+4,4),'gold')
 elif i==20:a.oval((6,7,26,36),'wood');a.line([(8,13),(24,13)],'metal',2);a.line([(8,29),(24,29)],'metal',2);a.line([(16,8),(16,35)],'gold')
 elif i==21:a.woven(1,20,30,17,'wood');a.poly([(5,19),(12,14),(26,18),(18,23),(7,23)],'metal');a.line([(10,17),(19,18)],'white')
 elif i==22:a.woven(3,20,26,17);a.oval((2,16,30,24),'gold');
 elif i==23:a.rect((11,3,20,38),'paper');
 else:a.oval((4,24,28,37),'wood');a.rect((10,9,22,32),'wood');a.oval((8,6,24,13),'gold');a.line([(2,9),(30,9)],'wood',3);a.line([(16,2),(16,18)],'wood',3)
 if i==22:
  for x,y in [(8,19),(18,17),(24,20)]:a.oval((x-3,y-3,x+3,y+2),'paper');a.line([(x,y-3),(x,y+1)],'clay')
 if i==23:
  for y in range(6,38,4):a.line([(12,y),(17 if y%8 else 20,y)],'ink')
 return a.im

def effect(i,f):
 a=Art(32,40);t=f/12;s=math.sin(f*math.tau/12)
 if i in (0,1,2,3,4,6,7,8,9,10):
  if i==0:a.rect((3,4,13,8),'metal');a.line([(12,7),(12,13)],'metal',2);a.oval((11,15+f,13,17+f),'water',None)
  elif i in (1,2,9):
   for n in range(5 if i==2 else 2):
    x=9+n*3
    if i==1:a.line([(x,35),(16,8),(23,35)],'water');a.line([(16,8),(18,12)],'paper')
    else:a.line([(x,3),(x+round(s),34)],'water',2)
    y=4+(f*3+n*5)%29;a.line([(x,y),(x,y+3)],'paper')
   a.d.arc((3,30,29,38),0,180,fill=P['blue'])
  elif i in (3,7,8,10):
   for n in range(3):
    y=9+n*9;xx=round(math.sin(t*math.tau+n)*3)
    if i==8:a.line([(16,4),(3+xx,y+15)],'paper');a.line([(16,4),(29-xx,y+15)],'blue')
    elif i==10:a.line([(4,y),(12+xx,y+2),(27,y)],'blue');a.line([(12+xx,y+2),(19,y+2)],'paper')
    else:a.d.arc((2+xx,y,29+xx,y+9),0,200 if i==7 else 170,fill=P['blue'],width=2);a.line([(10+xx,y+7),(18+xx,y+8)],'paper')
  elif i==4:
   r=2+f;a.d.ellipse((16-r,30-r//3,16+r,30+r//3),outline=(155,233,226,230-f*14));a.line([(16,28),(13-f//2,26-f//2)],'water');a.line([(18,28),(20+f//2,27-f//3)],'blue')
  else:
   for n in range(5):
    y=36-(f*2+n*7)%34;x=8+(n*7)%18;a.d.ellipse((x,y,x+3,y+3),outline=P['blue']);a.dot(x,y,'paper')
 elif i in (11,12,13,14,15):
  if i==11:
   a.line([(7,36),(25,30)],'wood',3);a.line([(8,30),(25,37)],'wooddark',3);a.flame(16,33,f)
  elif i in (13,14):
   for n in range(4):
    age=(f+n*3)%12;y=34-age*2;x=16+round(math.sin(age*.5+n)*3);a.oval((x-2-age//4,y-2,x+2+age//4,y+2),(180,171,152,180-age*12) if i==13 else (243,221,178,170-age*10),None)
  else:
   for n in range(6):
    age=(f+n*2)%12;x=16+round(math.cos(n*1.3)*age);y=32-round(age*(2 if i==12 else 1.5));a.line([(x,y),(x+1,y+1)],'gold' if age<7 else 'red')
 elif i in (5,16,17,18,19,20,21,22,23):
  for n in range(7 if i!=17 else 1):
   age=(f+n*2)%12;x=3+(n*7+age*(2 if i==16 else 1))%26;y=3+(n*5+age*2)%33
   if i==5:a.line([(x,y),(x-1,y+5)],(116,190,199,160))
   elif i in (17,18):a.leaf(x,y,4 if i==17 else 2,2,'gold' if i==17 else 'paper');a.line([(x,y),(x+2,y+1)],'dark')
   elif i==20:a.oval((x,y,x+1,y+1),'gold' if age<7 else (213,164,77,40),None)
   elif i==21:a.line([(x-1,y),(x+1,y)],'paper');a.line([(x,y-1),(x,y+1)],'paper')
   elif i in (16,22):a.rect((x,y,x+2,y+1),(194,123,84,200-age*12),None)
   else:a.line([(x,y),(x+1,y+1)],'gold' if i==23 else 'light')
 else:
  wing=2+round((s+1)*3);a.oval((15-wing,10,16,23),'gold');a.oval((17,10,18+wing,23),'clay');a.line([(16,12),(17,23)],'ink');a.line([(16,13),(13,9)],'wood');a.line([(17,13),(20,9)],'wood')
 return a.im

DRAW={'fruit':lambda i,f:still_small('fruit',i),'vegetable':lambda i,f:still_small('vegetable',i),'food':lambda i,f:prepared(i),'bakery':lambda i,f:bakery(i),'vessel':lambda i,f:vessels(i),'kitchen':lambda i,f:implements(i,'kitchen'),'tool':lambda i,f:implements(i,'tool'),'study':lambda i,f:study(i),'furniture':lambda i,f:furniture(i),'textile':lambda i,f:textiles(i),'plant':plant,'tree':lambda i,f:__import__('trees').tree(i,f),'animal':animal,'waterlife':marine,'architecture':lambda i,f:architecture(i),'street':lambda i,f:street(i),'workshop':workshop,'transport':lambda i,f:transport(i),'coast':lambda i,f:coast(i),'effect':effect}
def draw(design,frame=0):
 from refinements import refine
 return refine(design,DRAW[design['family']](design['index'],frame),frame)
