"""Check one article on the local production build or public site."""
import sys, time, json, os
from playwright.sync_api import sync_playwright
SITE='https://smallspaceplanner.com'
def check(slug, date, base=SITE):
    path='/learn/'+slug
    with sync_playwright() as pw:
        browser=pw.chromium.launch(**({'channel':'msedge'} if os.name=='nt' else {}))
        p=browser.new_page(viewport={'width':390,'height':844})
        p.set_default_timeout(12000)
        for route in ['/learn','/sitemap.xml',path]:
            r=p.goto(base+route,wait_until='domcontentloaded',timeout=30000)
            assert r.status==200,(route,r.status)
            if route=='/learn': assert p.locator('a[href="'+path+'"]').count(), 'Learn missing'
            if route=='/sitemap.xml': assert SITE+path+'<' in r.text(), 'sitemap missing'
        assert p.locator('link[rel=canonical]').first.get_attribute('href')==SITE+path, 'canonical'
        robots=p.locator('meta[name=robots]').first.get_attribute('content')
        assert 'index' in robots and 'noindex' not in robots and 'noindex' not in r.headers.get('x-robots-tag',''), robots
        data=[json.loads(t) for t in p.locator('script[type="application/ld+json"]').all_text_contents()]
        assert any(d.get('@type')=='Article' and d.get('datePublished')==date for d in data),str(data)[:320]
        images=p.locator('img[src*="images%2F"],img[src*="/images/"]')
        assert images.count()>=3, p.locator('img').evaluate_all('(xs)=>xs.map(x=>x.src)').__str__()[:250]
        # For new guides the first figure is the cover. Require an explicit
        # credit or generation disclosure there and on at least one other figure.
        captions = [im.locator('xpath=ancestor::figure[1]/figcaption').inner_text().lower()
                    for im in images.all()[:3]]
        def attributed(caption):
            return any(mark in caption for mark in ('photo by ', 'photo:', 'ai-generated', 'ai generated'))
        assert attributed(captions[0]) and sum(map(attributed, captions)) >= 2, captions
        assert len({im.get_attribute('src') for im in images.all()[:3]}) == 3, 'Repeated image'
        for im in images.all()[:3]:
            im.scroll_into_view_if_needed()
            assert im.evaluate('async i=>{await i.decode();return !!(i.alt && i.naturalWidth && i.width)}')
        widths=p.evaluate('[document.documentElement.scrollWidth,document.documentElement.clientWidth]')
        assert widths[0]<=widths[1],widths
        print(base+path,200,robots,date,widths,'3 images decoded, canonical, Article, Learn, sitemap OK',flush=True)
        browser.close()
if __name__=='__main__': check(*sys.argv[1:])
