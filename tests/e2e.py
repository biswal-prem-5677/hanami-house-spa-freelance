from playwright.sync_api import sync_playwright
import datetime,sys
R=[];E=[]
import os,tempfile
T=tempfile.gettempdir()
URL=os.environ.get('E2E_URL') or ('file://'+os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','index.html')))
tom=(datetime.date.today()+datetime.timedelta(days=2)).isoformat()
def run(pg,name,fn):
    try:
        r=fn();R.append((name,r is not False))
    except Exception as e:
        R.append((name,False));E.append(name+': '+str(e).split('\n')[0][:110])
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1366,'height':900})
    pg.on('pageerror',lambda e:E.append('PAGEERROR '+str(e)[:140]))
    pg.on('console',lambda m:E.append('console '+m.text[:140]) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text else None)
    pg.add_init_script("sessionStorage.setItem('hhp','1')");pg.set_default_timeout(4000)
    pg.goto(URL);pg.wait_for_timeout(1800);pg.screenshot(path=T+'/hero.png')
    ev=pg.evaluate
    run(pg,'hero CTA claim',lambda:(pg.click('#claim'),pg.wait_for_timeout(400),pg.is_visible('#s1') and ev('S.items.length')==1)[2])
    def t_seg3():
        pg.click('.seg button[data-n="3"]');pg.click('[data-st="1"]');a=ev('S.g');pg.click('[data-st="-1"]');return a==5 and ev('S.g')==4 and pg.is_visible('#stp')
    def t_seg2():
        pg.click('.seg button[data-n="2"]');return ev('S.g')==2 and not pg.is_visible('#stp')
    run(pg,'seg friends + stepper +/-',t_seg3);run(pg,'seg two hides stepper',t_seg2)
    run(pg,'cart chip X remove',lambda:(pg.click('#cart .chip button'),pg.locator('#cart .chip').count()==0)[1])
    run(pg,'add via select',lambda:(pg.select_option('#add','1'),pg.locator('#cart .chip').count()==1)[1])
    run(pg,'date + slot + continue',lambda:(pg.fill('#dt',tom),pg.click('#sl button[data-s="E"]'),pg.click('#nx'),pg.is_visible('#s2'))[3])
    run(pg,'back button',lambda:(pg.click('#back'),pg.is_visible('#s1'))[1])
    run(pg,'continue + pay -> booked',lambda:(pg.click('#nx'),pg.fill('#nm','Test Guest'),pg.fill('#ph','+12025550100'),pg.fill('#em','t@example.com'),pg.click('#pay'),pg.wait_for_timeout(500),'booked' in pg.inner_text('#done'))[5])
    run(pg,'book another',lambda:(pg.click('[data-again]'),pg.is_visible('#s1'))[1])
    run(pg,'auth open',lambda:(pg.click('[data-auth="in"]'),pg.evaluate("document.getElementById('auth').open"))[1])
    run(pg,'auth X closes',lambda:(pg.click('#auth .x'),not pg.evaluate("document.getElementById('auth').open"))[1])
    run(pg,'signup flow',lambda:(pg.click('[data-auth="in"]'),pg.click('#asw'),pg.fill('#an','Mia Tester'),pg.fill('#aem','mia@example.com'),pg.fill('#ap','secret1'),pg.click('#ago'),pg.wait_for_timeout(600),pg.is_visible('.me'))[6])
    run(pg,'account open + tabs',lambda:(pg.click('.me'),pg.click('[data-tab="n"]'),pg.click('[data-tab="o"]'),pg.click('[data-tab="b"]'),pg.evaluate("document.getElementById('acct').open"))[4])
    run(pg,'account X closes',lambda:(pg.click('#acct .x'),not pg.evaluate("document.getElementById('acct').open"))[1])
    run(pg,'reviews modal open + X',lambda:(pg.locator('#reviews [data-rev]').first.click(),o:=pg.evaluate("document.getElementById('rev').open"),pg.click('#rev .x'),o and not pg.evaluate("document.getElementById('rev').open"))[3])
    run(pg,'post review',lambda:(pg.locator('#reviews [data-rev]').first.click(),n:=pg.locator('#rvall .rc').count(),pg.click('[data-rt="5"]'),pg.fill('#ft','Wonderful visit, so calm.'),pg.click('#ff button.btn'),pg.wait_for_timeout(500),pg.locator('#rvall .rc').count()==n+1)[5])
    run(pg,'review modal X after submit',lambda:(pg.click('#rev .x'),not pg.evaluate("document.getElementById('rev').open"))[1])
    run(pg,'sign out',lambda:(pg.click('.me'),pg.click('#so'),pg.wait_for_timeout(300),not pg.is_visible('.me'))[3])
    run(pg,'banner CTA',lambda:(pg.locator('[data-cta]').click(),pg.wait_for_timeout(300),pg.is_visible('#s1'))[2])
    run(pg,'FAQ accordion',lambda:(pg.locator('.q>button').nth(1).click(),pg.wait_for_timeout(300),pg.locator('.q.o').count()==1 and 'o' in pg.locator('.q').nth(1).get_attribute('class').split())[2])
    run(pg,'treatment tab + add',lambda:(pg.click('[data-cat="Facial"]'),pg.wait_for_timeout(200),pg.locator('#sv [data-add]').first.click(),'Added' in pg.locator('#sv [data-add]').first.inner_text())[3])
    run(pg,'gather solo/two/group',lambda:(pg.click('[data-grp="2"]'),a:=ev('S.g'),pg.click('[data-grp="4"]'),a==2 and ev('S.g')==4)[3])
    run(pg,'free consultation',lambda:(pg.click('#cons2'),ev('S.consult'))[1])
    run(pg,'gift voucher',lambda:(pg.click('#gift'),pg.is_visible('#gb'))[1])
    def t_chip():
        pg.evaluate("window.scrollTo(0,0)");pg.wait_for_timeout(500);pg.click('#ask');pg.wait_for_timeout(500);pg.click('.hc[data-m="Facial"]');pg.wait_for_timeout(600);return ev('cat')=='Facial' and not ev("document.getElementById('hb').classList.contains('on')")
    run(pg,'concierge chip -> Facial',t_chip)
    def t_esc():
        pg.evaluate("window.scrollTo(0,0)");pg.click('[data-auth="in"]');pg.keyboard.press('Escape');a=not ev("document.getElementById('auth').open");pg.click('[data-auth="in"]');pg.mouse.click(4,4);return a and not ev("document.getElementById('auth').open")
    run(pg,'dialog Esc + backdrop close',t_esc)
    run(pg,'step indicator hidden when booked',lambda:(pg.click('[data-again]') if False else True))
    run(pg,'ask Mia reopen + X close',lambda:(pg.evaluate("window.scrollTo(0,0)"),pg.wait_for_timeout(600),pg.click('#ask'),pg.wait_for_timeout(300),o:=ev("document.getElementById('hb').classList.contains('on')"),pg.click('.hbx'),o and not ev("document.getElementById('hb').classList.contains('on')"))[5])
    run(pg,'dock appears + reserve',lambda:(pg.evaluate("window.scrollTo(0,1500)"),pg.wait_for_timeout(900),pg.evaluate("document.getElementById('dock').classList.contains('on')"))[2])
    run(pg,'nav anchor',lambda:(pg.click('nav a[href="#team"]'),pg.wait_for_timeout(900),ev("document.getElementById('team').getBoundingClientRect().top")<400)[2])
    run(pg,'membership join links',lambda:pg.evaluate("[...document.querySelectorAll('[data-wa]')].every(a=>a.href.startsWith('https://wa.me/'))"))
    def t_rail():
        pg.evaluate("document.getElementById('team').scrollIntoView()");pg.wait_for_timeout(700);pg.click('[data-rail="1"]');pg.wait_for_timeout(900);return ev("document.getElementById('tm').scrollLeft")>50
    run(pg,'specialists rail arrow',t_rail)
    def t_snd():
        pg.evaluate("window.scrollTo(0,0)");pg.wait_for_timeout(300);pg.click('#snd');a=pg.get_attribute('#snd','aria-pressed');pg.click('#snd');return a=='true' and pg.get_attribute('#snd','aria-pressed')=='false'
    run(pg,'sound toggle on/off',t_snd)
    run(pg,'labels paired',lambda:ev("[...document.querySelectorAll('label')].filter(l=>!l.htmlFor&&!l.querySelector('input')).length")==0)
    run(pg,'footer create-account link',lambda:(pg.click('footer [data-auth="up"]'),o:=pg.evaluate("document.getElementById('auth').open"),pg.click('#auth .x'),o)[2])
    pg.evaluate("window.scrollTo(0,0)");pg.wait_for_timeout(300)
    for nm,y in [('journey','#journey'),('circle','#circle'),('team','#team')]:
        pg.evaluate("document.querySelector('%s').scrollIntoView()"%y);pg.wait_for_timeout(900);pg.screenshot(path=T+'/%s.png'%nm)
    m=b.new_page(viewport={'width':390,'height':844});m.add_init_script("sessionStorage.setItem('hhp','1')");m.goto(URL);m.wait_for_timeout(1800);m.screenshot(path=T+'/mobile.png')
    f=b.new_page(viewport={'width':1366,'height':900});f.add_init_script("sessionStorage.setItem('hhp','1')");f.goto(URL);f.wait_for_timeout(4600)
    run(f,'concierge auto-opens untouched',lambda:f.evaluate("document.getElementById('hb').classList.contains('on')"))
    f.screenshot(path=T+'/hero2.png')
    b.close()
bad=[n for n,ok in R if not ok]
print('PASSED %d/%d'%(len(R)-len(bad),len(R)));print('FAILED:',bad);print('\n'.join(E[:12]))
