"""Only advance a reviewed one-article child of the current production commit."""
import os, subprocess, json, re, sys, datetime as dt, urllib.request
from pathlib import Path
def run(*a):
    return subprocess.check_output(a,encoding='utf8').strip()
def git(*a): return run('git',*a)
def api(path):
    return json.loads(run('gh','api','repos/'+os.environ['GITHUB_REPOSITORY']+'/'+path))
def live(path):
    with urllib.request.urlopen('https://smallspaceplanner.com'+path,timeout=30) as r:
        return r.read().decode()
def stop(msg):
    print(msg)
    sys.exit(1 if '--confirm' in sys.argv else 0)
main=git('rev-parse','origin/main')
preview=os.environ['GITHUB_EVENT_NAME']=='push'
now=dt.datetime.now(dt.timezone.utc)
status=api('commits/'+main+'/status')
v=next(x for x in status['statuses'] if x['context']=='Vercel')
assert status['state']=='success' and v['state']=='success', 'Production deployment unresolved'
print('Production',main,v['updated_at'])
if os.environ['GITHUB_REF']=='refs/heads/editorial/daily-publisher':
    stop('Publisher installation test')
if not git('branch','-r','--list','origin/editorial/daily-ready'):
    stop('Queue empty')
sha=git('rev-parse','origin/editorial/daily-ready')
if '--confirm' in sys.argv: assert sha==sys.argv[-1]
if git('branch','-r','--contains',sha,'--list','origin/main'):
    stop('Already integrated')
assert git('show','-s','--format=%P',sha)==main,'Rebase ready guide onto latest main'
registry='lib/learnArticles.ts'
def articles(ref):
    return re.findall(r'["\']?slug["\']?\s*:\s*"([a-z0-9-]+)"',git('show',ref+':'+registry))
old,new=articles(main),articles(sha)
assert new[1:]==old and new[0] not in old
slug=new[0]
files=git('diff','--name-only',main,sha).splitlines()
assert all(f==registry or re.fullmatch(r'public/images/[a-z0-9-]+/[a-z0-9-]+\.webp',f) for f in files)
assert len(files)>=4 and not git('diff','--diff-filter=MDT','--name-only',main,sha,'--','public')
day=re.search(r'"updated":\s*"(\d{4}-\d{2}-\d{2})"',git('show',sha+':'+registry)).group(1)
print('Queue',slug,day,sha)
if not preview:
    if day>now.date().isoformat(): stop('Future issue')
    assert day==now.date().isoformat(),'Refresh stale article date'
    ready=dt.datetime.fromisoformat(v['updated_at'].replace('Z','+00:00'))+dt.timedelta(days=1)
    if now<ready:
        seconds=(ready-now).total_seconds()
        if seconds>300: stop('Cooldown until '+ready.isoformat())
        if '--confirm' in sys.argv:
            import time
            time.sleep(seconds+2)
            os.execv(sys.executable,[sys.executable,*sys.argv])
    assert api('commits/'+sha+'/status')['state']=='success','Unresolved preview'
    assert api('git/ref/heads/main')['object']['sha']==main
    sitemap=live('/sitemap.xml')
    library=live('/learn')
    for page in [sitemap,library]:
        assert '/learn/'+old[0] in page and '/learn/'+slug not in page
    assert not api('actions/runs?branch=main&event=push&status=in_progress')['total_count']
with open(os.environ['GITHUB_OUTPUT'],'a') as f:
    print('candidate='+sha,'slug='+slug,'day='+day,sep='\n',file=f)
