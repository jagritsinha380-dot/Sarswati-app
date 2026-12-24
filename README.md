# Saraswati: Goddess of Education (Free App Package)

यह पूरा तैयार पैकेज है जिसे आप सीधे **GitHub** पर अपलोड करके फ्री में लाइव ऐप और **`.apk` फ़ाइल** बना सकते हैं।

## इस पैकेज में क्या है?
- `index.html` — पूरा ऐप (Class 6–10 CBSE / UP Board / ICSE, Top YouTube Lectures, Mock Tests & Pre-Boards, AI Doubt Solver, Analytics)
- `manifest.json` — Android/PWA ऐप का नाम, थीम और फुल-स्क्रीन सेटअप
- `sw.js` — बेसिक Service Worker (इंस्टॉल करने और तेज़ लोडिंग के लिए)
- `README.md` — यह स्टेप-बाय-स्टेप गाइड

## Step 1: GitHub पर अपलोड करें
1. Chrome में `github.com` खोलें और एक नई **Public Repository** बनाएँ (जैसे `saraswati-app`)।
2. **Add file → Upload files** पर क्लिक करें और इस zip से निकाली गई चारों फ़ाइलें (`index.html`, `manifest.json`, `sw.js`, `README.md`) अपलोड करके **Commit changes** करें।

## Step 2: फ्री में लाइव लिंक (GitHub Pages) चालू करें
1. Repository की **Settings → Pages** में जाएँ।
2. **Source** में `Deploy from a branch` चुनें, Branch में `main` और folder में `/ (root)` रखकर **Save** करें।
3. 1–2 मिनट में आपका लाइव लिंक मिल जाएगा: `https://<your-username>.github.io/saraswati-app/`

## Step 3: बिना कोडिंग के `.apk` फ़ाइल बनाएँ
1. अपने फ़ोन में Chrome खोलकर `pwabuilder.com` पर जाएँ।
2. अपना GitHub Pages वाला लिंक पेस्ट करके **Start** दबाएँ।
3. **Package for stores → Android** चुनकर फ्री में अपनी `.apk` और `.aab` (Play Store वाली फ़ाइल) डाउनलोड करें।
   *(Play Store पर अपलोड करने के लिए Google Play Console की $25 one-time fee लगती है।)*

## Live AI Doubt Solver (Optional)
ऐप के अंदर **AI Doubt → AI Key** बटन पर क्लिक करके आप अपनी फ्री Gemini API key (Google AI Studio से) अपने फ़ोन में सेव कर सकते हैं। Key GitHub पर अपलोड नहीं करनी होती।
