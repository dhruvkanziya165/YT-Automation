---
name: socho-zara
description: Add or edit episodes for the Socho Zara Hindi "Kya ho agar" reel series and render them. Use when asked for new reels, new episodes or the next batch.
---
1. Topic TOPICS.md se lo. Har fact web par verify karo; anishchit ho to "shayad" bolo.
2. content/episodes.json ke end mein jodo: 5-6 lines, pehli line 3 second ka hook, aakhri line CTA.
   `say` Devanagari (awaaz), `show` Hinglish (caption), `head` 2-3 shabd, `bg`, `prop` (engine/shots.js ki list), `mood` scared|think|idle.
3. Naya visual chahiye to engine/shots.js ke PROPS mein code se banao. Har episode mein kuch naya ho (YouTube template-repeat content ko monetize nahi karta).
4. `python make.py N`, phir frames dekh kar check karo ki text kat nahi raha.
