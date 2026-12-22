#!/usr/bin/env python3
"""python make.py            -> aaj ka episode
   python make.py 3          -> episode number 3"""
import sys, os, json, glob, shutil, subprocess, datetime, urllib.request, tarfile
import numpy as np, soundfile as sf
from piper import PiperVoice, SynthesisConfig
R = os.path.dirname(os.path.abspath(__file__)); SR = 44100; SPEED = 0.80   # chhota number = tez awaaz
V = 'vits-piper-hi_IN-rohan-medium'; VD = os.path.join(R, 'voices', V)
if not os.path.isdir(VD):
    os.makedirs(R + '/voices', exist_ok=True); tgz = R + '/voices/v.tar.bz2'
    urllib.request.urlretrieve(f'https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/{V}.tar.bz2', tgz)
    tarfile.open(tgz).extractall(R + '/voices', filter='data'); os.remove(tgz)
eps = json.load(open(R + '/content/episodes.json', encoding='utf-8'))
today = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=5.5)).date()
special = len(sys.argv) > 1 and sys.argv[1] == 'special'
if special: eps = json.load(open(R + '/content/special.json', encoding='utf-8'))
n = next(i + 1 for i, e in enumerate(eps) if e['slug'] == sys.argv[2]) if special else int(sys.argv[1]) if len(sys.argv) > 1 else (today - datetime.date(2026, 12, 22)).days + 1
if not 1 <= n <= len(eps): sys.exit(f'Episode {n} nahi hai (1-{len(eps)}). content/episodes.json mein aur jodo.')
ep = eps[n - 1]
voice = PiperVoice.load(VD + '/hi_IN-rohan-medium.onnx')
def say(t):
    ch = list(voice.synthesize(t, syn_config=SynthesisConfig(length_scale=SPEED)))
    x = np.concatenate([c.audio_float_array for c in ch]); r = ch[0].sample_rate
    nz = np.where(np.abs(x) > 0.012)[0]; x = x[max(nz[0] - 200, 0):nz[-1] + 500]
    m = int(len(x) * SR / r); return np.interp(np.linspace(0, len(x) - 1, m), np.arange(len(x)), x)
t = 0.0; words = []; shots = []; clips = []
for i, l in enumerate(ep['lines']):
    c = say(l['say']); d = len(c) / SR; clips.append((t, c))
    w = l['show'].split(); tot = sum(len(x) + 2 for x in w); a = t
    for x in w:
        b = a + d * (len(x) + 2) / tot; words.append(dict(w=x, s=round(a, 3), e=round(b, 3), line=i)); a = b
    end = t + d + (0.1 if i < len(ep['lines']) - 1 else 0.5)
    shots.append(dict(start=round(t, 3), end=round(end, 3), **{k: l[k] for k in ('head', 'bg', 'prop', 'mood') if k in l})); t = end
N = int(t * SR) + SR; vo = np.zeros(N); fx = np.zeros(N)
def add(buf, at, x, g):
    i = int(at * SR); x = x[:len(buf) - i]; buf[i:i + len(x)] += g * x
for at, c in clips: add(vo, at, c, 1)
vo *= 0.9 / np.abs(vo).max()
def tone(f, d, k): tt = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * tt) * np.exp(-tt * k)
rg = np.random.default_rng(n); m = int(.25 * SR)
wh = np.convolve(rg.standard_normal(m), np.ones(24) / 24, 'same') * np.sin(np.linspace(0, np.pi, m)) ** 2 * 3
for s in shots[1:]: add(fx, s['start'] - .12, wh, .15); add(fx, s['start'] + .03, tone(520, .09, 40), .15)
notes = [220, 262, 330, 294, 220, 262, 392, 330]      # apna banaya hua background music
for k in range(int(t / .3)): add(fx, k * .3, tone(notes[k % 8] * (1 if k % 16 < 8 else 1.122), .28, 12) + .3 * tone(notes[k % 8] * 2, .28, 20), .06)
W = R + '/engine/web'; shutil.rmtree(W, ignore_errors=True); os.makedirs(W)
for f in ('index.html', 'lib.js', 'chars.js', 'env.js', 'main.js', 'shots.js'): shutil.copy(f'{R}/engine/{f}', W)
shutil.copytree(R + '/engine/fonts', W + '/fonts')
open(W + '/words.js', 'w', encoding='utf-8').write('const WORDS=' + json.dumps(words) + ';window.EPISODE=' + json.dumps(dict(shots=shots)) + ';')
custom = f"{R}/engine/custom/{ep['slug']}.js"
if os.path.exists(custom): shutil.copy(custom, W + '/shots.js')
os.makedirs(R + '/output', exist_ok=True); name = f"{R}/output/{n:02d}_{ep['slug']}"
if special:
    fx *= 0.8
    def noise(d, k): m = int(d * SR); return rg.standard_normal(m) * np.exp(-np.arange(m) / SR * k)
    tk = np.arange(int(.25 * SR)) / SR; kick = np.sin(2 * np.pi * (45 * tk + 6 * (1 - np.exp(-tk * 30)))) * np.exp(-tk * 16)
    for k in range(int(t / .46)):
        add(fx, k * .46, kick, .16); add(fx, k * .46 + .23, noise(.05, 90), .03)
        add(fx, k * .46, tone([55, 55, 65.4, 49][(k // 4) % 4], .4, 5), .10)
    boom = tone(48, 1.1, 3.5) + .25 * noise(1.1, 6)
    for i, frac in ((0, .55), (4, .6), (5, .45)):
        at = shots[i]['start'] + (shots[i]['end'] - shots[i]['start']) * frac
        add(fx, at, boom, .45); m = int(.7 * SR); add(fx, at - .7, noise(.7, 0)[:m] * np.linspace(0, 1, m) ** 3, .07)
sf.write(R + '/engine/mix.wav', np.clip(vo + fx, -.98, .98)[:int(t * SR)], SR)
subprocess.run(['node', R + '/engine/render.js', 'video', R + '/engine/silent.mp4'], cwd=R + '/engine', check=True)
# channel logo, gol kaat kar upar beech mein
LOGO = "[2:v]scale=130:130,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='if(lte(hypot(X-65,Y-65),64),255,0)'[l];[0:v][l]overlay=475:105[v]"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', R + '/engine/silent.mp4', '-i', R + '/engine/mix.wav', '-i', R + '/assets/logo.png',
                '-filter_complex', LOGO, '-map', '[v]', '-map', '1:a', '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '44100',
                '-c:v', 'libx264', '-crf', '23', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', name + '.mp4'], check=True)
open(name + '.txt', 'w', encoding='utf-8').write(f"{ep['title']}\n\n{ep['caption']}\n\nVoice: IIT Madras IndicTTS (c) 2016 TTS Consortium, TDIL, MeitY, Hema A Murthy & S Umesh\n")
print(name + '.mp4', round(t, 1), 'sec')
