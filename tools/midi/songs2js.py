import sys, os, json
sys.path.insert(0,'/tmp/midi_tools')
from parse import parse
src=sys.argv[1]; out=[]
for f in sorted(os.listdir(src)):
    div,tempos,ts,tracks=parse(os.path.join(src,f)); q=div//4
    title=' '.join(w.capitalize() for w in f.split('-')[1:-2])
    key=f.split('-')[-1].replace('.mid','')
    S={'title':title,'bpm':round(tempos[0][1],2),'key':key,'steps':128}
    dr={k:[0]*128 for k in ['kick','snare','clap','hat','ohat','crash']}; tom=[]
    m={36:'kick',38:'snare',39:'clap',42:'hat',46:'ohat',49:'crash'}
    by={tr['name']:tr['notes'] for tr in tracks if tr['notes']}
    for s,l,n,v,ch in by['Drums']:
        st=round(s/q)%128
        if n in m: dr[m[n]][st]=max(dr[m[n]][st],v)
        else: tom.append([st,n,v])
    S.update(dr); S['tom']=tom
    def mono(name): return [[round(s/q)%128,max(1,round(l/q)),n,v] for s,l,n,v,ch in by.get(name,[])]
    def chords(name):
        g={}
        for s,l,n,v,ch in by.get(name,[]): g.setdefault((round(s/q)%128,max(1,round(l/q)),v),[]).append(n)
        return [[s,l,sorted(ns),v] for (s,l,v),ns in sorted(g.items())]
    S['bass']=mono('Bass'); S['acid']=mono('Acid'); S['lead']=mono('Lead'); S['bells']=mono('Bells')
    S['stabs']=chords('Stabs'); S['pads']=chords('Pads')
    out.append(S)
js='const SONGS = [ // ten 8-bar loops (from shredle-soundtrack-10-tracks-v2), all on a 16th-note grid of 128 steps\n'+',\n'.join('  '+json.dumps(S,separators=(',',':')) for S in out)+'\n];'
open('/tmp/midi_tools/songs.js','w').write(js)
print(len(js)); print([ (S['title'],S['bpm'],S['key'],len(S['tom']),len(S['pads'])) for S in out])
