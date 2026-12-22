"""Aaj (IST) ke liye queue mein jo reel hai, use output/reel.mp4 banata hai."""
import json, sys, subprocess, datetime, glob, shutil, os
R = os.path.dirname(os.path.abspath(__file__))
day = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1] else (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=5.5)).date().isoformat()
slug = json.load(open(R + '/content/queue.json'))
if day not in slug: sys.exit(f'{day} ke liye queue mein koi reel nahi. content/queue.json mein jodo.')
subprocess.run([sys.executable, R + '/make.py', 'special', slug[day]], check=True)
base = glob.glob(f'{R}/output/*_{slug[day]}.mp4')[0][:-4]
shutil.copy(base + '.mp4', R + '/output/reel.mp4'); shutil.copy(base + '.txt', R + '/output/reel.txt')
print('DATE=' + day)
