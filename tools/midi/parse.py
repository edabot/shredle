import struct, sys, json, os
def varlen(d,i):
    v=0
    while True:
        b=d[i]; i+=1; v=(v<<7)|(b&0x7f)
        if not b&0x80: return v,i
def parse(path):
    data=open(path,'rb').read()
    assert data[:4]==b'MThd'; hl,fmt,ntr,div=struct.unpack('>IHHH',data[4:14]); i=8+hl
    tracks=[]; tempos=[]; ts=[]
    while i<len(data) and len(tracks)<ntr:
        tag=data[i:i+4]; ln=struct.unpack('>I',data[i+4:i+8])[0]; d=data[i+8:i+8+ln]; i+=8+ln
        if tag!=b'MTrk': continue
        j=0;t=0;name='';run=None;on={};notes=[];chans=set();prog={}
        while j<len(d):
            dt,j=varlen(d,j); t+=dt; st=d[j]
            if st==0xff:
                typ=d[j+1]; l,k=varlen(d,j+2); body=d[k:k+l]; j=k+l
                if typ==3: name=body.decode('latin1')
                if typ==0x51: tempos.append((t,60e6/int.from_bytes(body,'big')))
                if typ==0x58: ts.append((t,body[0],2**body[1]))
                continue
            if st in (0xf0,0xf7): l,k=varlen(d,j+1); j=k+l; continue
            if st&0x80: run=st; j+=1
            else: st=run
            hi=st&0xf0; ch=st&0xf
            if hi in (0xc0,0xd0): 
                if hi==0xc0: prog[ch]=d[j]
                j+=1; continue
            a,b=d[j],d[j+1]; j+=2
            if hi==0x90 and b>0: on.setdefault((ch,a),[]).append((t,b)); chans.add(ch)
            elif hi in (0x80,0x90):
                if on.get((ch,a)): s,v=on[(ch,a)].pop(0); notes.append((s,t-s,a,v,ch))
        tracks.append(dict(name=name,notes=sorted(notes),chans=sorted(chans),prog=prog))
    return div,tempos,ts,tracks
if __name__=='__main__':
    for f in sorted(os.listdir(sys.argv[1])):
        div,tempos,ts,tracks=parse(os.path.join(sys.argv[1],f))
        q=div/4; allN=[n for tr in tracks for n in tr['notes']]
        end=max(s+l for s,l,*_ in allN); bars=end/(div*4)
        off=sum(1 for s,*_ in allN if abs(s/q-round(s/q))>0.05)
        print(f, 'tpq',div,'tempo',[round(b,1) for _,b in tempos],'ts',ts[:1],'bars %.2f'%bars,'offgrid',off)
        for tr in tracks:
            if tr['notes']: 
                ps=[n[2] for n in tr['notes']]
                print('   ',repr(tr['name']),'ch',[c+1 for c in tr['chans']],'n',len(tr['notes']),'pitch',min(ps),'-',max(ps), 'drums' if 9 in tr['chans'] else '', sorted(set(ps)) if 9 in tr['chans'] else '')
