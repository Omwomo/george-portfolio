# George Kekumu — Portfolio

Senior Nuclear Systems Engineer portfolio built with React + Vite.

---

## 🚀 Quick Setup

```bash
npm install
npm run dev
```
Open **http://localhost:5173**

---

## 🖼️ Adding a Profile Photo

1. Place your photo in `public/images/profile.jpg` (lowercase!)
2. Open `src/App.jsx`, find this line:
   ```jsx
   {false ? (
   ```
   Change `false` to `true`
3. Save → browser refreshes automatically

---

## 🌐 Deploy to Vercel

```bash
git init
git add .
git commit -m "George portfolio initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/george-portfolio.git
git push -u origin main
```
Then go to **vercel.com** → Import repo → Deploy. Live in ~60 seconds.

### Push updates:
```bash
git add .
git commit -m "Update"
git push
```

> ⚠️ If images show locally but not on Vercel, the filenames are wrong case.
> Fix: `git rm -r --cached public/images && git add public/images && git push`

---

## ✏️ Edit Content

All content is at the top of `src/App.jsx`:

| Variable | What it controls |
|----------|-----------------|
| `EXPERIENCE` | Job roles, descriptions, bullet points |
| `SKILLS` | Skill names and proficiency levels (0–100) |
| Hero section | Search for `hero-tagline` to update the intro |
| Contact | Search for `georgekekumu793` to update email/location |

---

## 📁 Structure

```
george-portfolio/
├── public/images/    ← Profile photo goes here
├── src/
│   ├── App.jsx       ← Edit all content here
│   └── main.jsx      ← Don't edit
├── index.html
├── package.json
└── vite.config.js
```
