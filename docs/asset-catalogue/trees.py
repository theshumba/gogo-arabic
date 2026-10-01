"""Species-specific crowns: branches, silhouette and foliage shape differ, not just hue."""
import math,random
from art import Art,P
# Each canopy is a deliberate branch plan: centre x, y, spread x, y.
CROWNS={
2:[(13,33,10,9),(27,23,12,11),(44,29,12,10),(36,43,14,9)],
3:[(11,40,10,9),(20,23,14,12),(41,21,15,12),(49,40,12,10),(30,42,16,10)],
4:[(21,35,13,13),(38,25,14,16),(43,43,12,9)],
5:[(20,29,13,14),(40,31,15,18),(28,44,13,10)],
6:[(18,36,14,15),(31,23,14,12),(47,34,13,14),(32,45,13,10)],
7:[(13,35,11,10),(27,22,13,13),(43,24,13,12),(48,40,10,10),(28,43,17,12)],
8:[(28,14,9,10),(24,30,15,13),(40,34,14,14),(31,48,16,9)],
9:[(12,32,10,12),(25,23,14,13),(44,31,13,14),(32,45,14,10)],
10:[(11,32,10,9),(24,17,12,10),(40,19,13,11),(51,33,10,9),(32,37,16,10)],
11:[(12,40,11,10),(24,23,14,16),(45,24,13,15),(43,43,16,10)],
12:[(14,32,11,9),(30,26,15,10),(46,36,14,11),(24,42,13,9)],
13:[(12,34,10,9),(25,21,14,11),(41,23,13,12),(50,36,11,12),(34,44,16,10)],
14:[(22,27,13,11),(42,29,15,14),(29,44,15,12)],
15:[(10,32,9,5),(22,26,14,6),(41,26,16,6),(53,32,8,5)],
18:[(19,29,12,9),(35,18,11,11),(43,32,13,12),(31,44,17,10)],
19:[(12,27,11,7),(29,20,16,8),(47,24,14,8),(37,34,17,7)],
20:[(12,30,11,10),(29,18,17,14),(47,28,14,14),(33,39,15,10)],
21:[(30,12,8,10),(27,25,11,13),(33,42,12,15)],
22:[(12,24,10,8),(28,15,12,10),(45,19,13,9),(49,32,10,7)],
23:[(12,35,10,9),(26,27,13,12),(43,34,14,11),(32,46,13,8)],
24:[(10,28,9,4),(23,23,12,5),(41,22,14,5),(54,27,8,4)]}

def crown(a,x,y,rx,ry,seed,s,col='green'):
 rng=random.Random(seed);points=[]
 for n in range(18):
  t=n*math.tau/18;r=.83+rng.random()*.17;points.append((x+math.cos(t)*rx*r+s,y+math.sin(t)*ry*r))
 a.poly(points,'deep');inner=[(x+(px-x)*.85+s*.1,y+(py-y)*.85-1) for px,py in points];a.poly(inner,col,None)
 for n in range(max(14,rx*ry//5)):
  xx=rng.randrange(-rx+2,rx-1);yy=rng.randrange(-ry+2,ry-1)
  if xx*xx/rx**2+yy*yy/ry**2<.67:
   a.line([(x+xx+s,y+yy),(x+xx+s+2,y+yy)],'paper' if col=='clay' else 'leaf' if yy<1 else 'deep')

def tree(i,f):
 a=Art(64,80);s=round(math.sin(f*math.tau/12));a.shadow(32,75,47)
 if i in (0,1):
  trunk=[(29,74),(35,74),(39 if i else 34,30),(33 if i else 29,29)]
  a.poly(trunk,'wood')
  for y in range(34,74,4):a.line([(31+(74-y)//10 if i else 30,y),(35+(74-y)//11 if i else 33,y-1)],'clay')
  origin=(36,29) if i else (31,27)
  tips=[(-28,-1),(-24,-15),(-10,-24),(9,-22),(25,-12),(26,5),(-21,15),(15,15)] if i else [(-28,4),(-27,-9),(-13,-19),(2,-22),(17,-18),(28,-3),(-17,15),(22,13)]
  for n,(dx,dy) in enumerate(tips):
   x,y=origin;a.poly([(x,y),(x+dx*.4,y+dy*.6-3),(x+dx+s,y+dy),(x+dx*.6,y+dy*.6+2)],'deep');a.line([(x,y),(x+dx*.5,y+dy*.5-2),(x+dx+s,y+dy)],'leaf')
   for q in (.3,.45,.6,.75):a.line([(x+dx*q,y+dy*q),(x+dx*q-4,y+dy*q+7)],'green',2);a.line([(x+dx*q+1,y+dy*q),(x+dx*q-2,y+dy*q+6)],'leaf')
  for x,y in ([(30,31),(35,34),(40,31)] if i else [(25,29),(27,36),(35,32),(39,35)]):a.oval((x,y,x+4,y+5),'wood' if i else 'dark');a.dot(x+1,y+1,'gold')
  return a.im
 width=15 if i==22 else 8 if i in (3,11,19,20) else 5
 a.poly([(29-width//2,75),(31-width//2,62),(30-width//2,32),(33+width//2,32),(33+width//2,62),(37+width//2,75)],'wood');a.line([(30-width//2,68),(31-width//2,40)],'clay',2)
 if i in (16,17):
  # Cypress is a tall tight flame; cedar has long layered boughs.
  for k in range(6):
   y=10+k*8;r=(3+k*2) if i==16 else (6+k*4)
   a.poly([(32+s,y-8),(32-r,y+11),(32+r,y+11)],'deep');a.poly([(32+s,y-5),(34-r,y+7),(29+r,y+7)],'green',None)
   for x in range(34-r,30+r,4):a.line([(x,y+5),(x+2,y+5)],'leaf')
  return a.im
 crowns=CROWNS[i]
 for x,y,rx,ry in crowns:a.line([(32,63),(x,y+4)],'wood',3);a.line([(32,61),(x,y+2)],'clay')
 for n,(x,y,rx,ry) in enumerate(crowns):crown(a,x,y,rx,ry,i*101+n,s,'clay' if i==10 else 'green')
 if i in range(2,15):
  for n,(x,y,rx,ry) in enumerate(crowns):
   xx=x+s+rx//3;yy=y+2
   if i in (2,11):
    for dx,dy in [(0,0),(2,2),(-1,4)]:a.oval((xx+dx,yy+dy,xx+dx+1,yy+dy+2),'deep' if i==2 else 'purple',None)
   elif i==3:a.poly([(xx,yy-2),(xx+2,yy-3),(xx+3,yy+2),(xx,yy+4),(xx-2,yy+2)],'purple',None)
   elif i==8:a.poly([(xx,yy-3),(xx+1,yy),(xx+3,yy+2),(xx,yy+4),(xx-2,yy+2)],'gold',None)
   elif i in (12,13):a.line([(xx,yy),(xx+2,yy+3),(xx+1,yy+6)],'wooddark' if i==12 else 'clay',2)
   elif i==10:
    for dx,dy in [(0,-2),(-2,0),(2,0),(0,2)]:a.dot(xx+dx,yy+dy,'paper')
    a.dot(xx,yy,'gold')
   else:
    col={4:'red',5:'gold',6:'clay',7:'red',9:'clay',14:'gold'}[i];a.oval((xx-1,yy-1,xx+2,yy+2),col,None);a.dot(xx,yy-1,'light')
 if i==20:
  for x in range(5,61,4):
   start=31+abs(x-32)//4;end=56+(x*3)%9;a.line([(x+s,start),(x+s,end)],'deep');
   for y in range(start+2,end,3):a.leaf(x+s,y,-2,3,'leaf')
 if i==23:
  for dx in (-21,-12,11,20):a.line([(32,60),(32+dx,75)],'wood',2);a.line([(32+dx,75),(34+dx,78)],'dark')
 return a.im
