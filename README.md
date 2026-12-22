# Socho Zara: roz ek Hindi "Kya Ho Agar?" reel

## Roz automatic: GitHub Actions video banata hai > public Release > Zapier YouTube par upload
Repo public honi chahiye. content/queue.json mein date aur episode likho.

## Apne PC par
Python, Node, ffmpeg install karo, phir:
    pip install -r requirements.txt
    npm install && npx playwright install chromium
    python make.py        (aaj ka)     python make.py 5   (episode 5)

## Badlav
Awaaz ki speed: make.py mein SPEED (0.75 = aur tez). Script: content/episodes.json.

## Skills (.claude/skills) - Claude Code is folder mein khologe to mil jayenge
stick-figure (engine isi se), kurzgesagt, animation-principles, motion-art-direction,
cartoon-3d-short, roblox-in-this-town (Roblox Studio chahiye), socho-zara (naye episodes).
stick-figure / kurzgesagt ko apna setup (.claude/kit) chalana padta hai, pehli baar ~1 GB download.
Shaamil nahi: zack-d-films (paid MuAPI key), ArcReel (Docker + paid AI providers, AGPL).

## Poora automation (ek baar setup)
1. GitHub repo **public** rakho (Zapier video isi ke Release link se leta hai).
2. Repo > Settings > Secrets and variables > Actions > New secret: naam `ZAPIER_HOOK`, value = Zapier webhook link (chat mein diya hai).
3. Actions > daily-reel > Run workflow se ek baar test karo.
4. Roz: queue.json se aaj ki reel render > Release > Zapier > YouTube par **private** upload.
5. Reel theek lage to Zapier workflow ke code mein `PRIVACY = "public"` kar do.
Roz ke liye `content/queue.json` mein nayi date aur episode jodo (episode `engine/custom/` mein ya `content/special.json` mein).
