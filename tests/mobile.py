from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pp:
 br=pp.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox','--disable-dev-shm-usage'])
 p=br.new_page(viewport={'width':896,'height':414},has_touch=True)
 errors=[]
 p.on('pageerror',lambda e:(print(e.stack) if len(errors)<2 else None,errors.append(e)))
 p.goto('file://'+os.path.abspath(os.getenv('GAME','web/index.html')))
 p.set_default_timeout(4000)
 def js(s):return p.evaluate(s)
 def tap(x,y):p.touchscreen.tap(80+x*.575,y*.575)
 def act(s):p.locator('[data-a="'+s+'"]').first.tap()
 def snap(s):
  p.wait_for_timeout(310);p.screenshot(path='/tmp/mobile'+s+'.jpg')
 act('new');snap('new');act('begin');act('city');act('bag');snap('bag');act('arena');act('fight')
 p.wait_for_timeout(320)
 def wheel(x,y,x1,y1):
  tap(js('fight.px'),440);tap(x,y);tap(x1,y1)
 wheel(230,466,300,466);p.wait_for_timeout(390);tap(922,558);snap('step');act('confirmmove')
 p.wait_for_timeout(1150)
 print('after run',js('[fight.ap,dist()]'))
 for i in range(15):
  if js('fight.ended'):break
  if js('dist()>1.96'):
   wheel(230,466,300,466);p.wait_for_timeout(380);tap(js('fight.ex')-41,570);act('confirmmove');p.wait_for_timeout(1150)
  if js('fight.ap>=4'):
   wheel(171,410,130,342);p.wait_for_timeout(380)
   if not js('fight.target'):snap('failure');raise ValueError(js('[fight.menu,fight.sub,dist(),fight.ap]'))
   tap(444,195) if i%2==0 else tap(390,477);snap('aim');act('strike');p.wait_for_timeout(810)
  if js('fight.ended'):break
  act('end');p.wait_for_timeout(380)
  if js('!!fight.qte'):snap('qte');tap(640,450)
  p.wait_for_function('fight.ended || !fight.busy')
 print('end',js('[fight.p.hp,fight.e.hp,fight.round,fight.ended,ac?.state]'))
 p.wait_for_timeout(1010);snap('victory');act('loot:0');p.reload();act('city');assert js('hero.level')==1
 print('save restored',js('hero.level'),'errors',len(errors))
 assert not errors
 br.close()
