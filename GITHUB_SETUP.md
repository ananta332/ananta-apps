# GitHub-এ ওয়েবসাইট ও `.exe` পাবলিশ করার সহজ গাইড

তোমার ওয়েবসাইটটি সম্পূর্ণ রেডি (`D:\All project\ananta-portfolio`)।
**গুরুত্বপূর্ণ:** বড় `.exe` ফাইলগুলো কখনো সরাসরি Git repo-তে আপলোড করবে না (`.gitignore` আগেই ওগুলো ব্লক করে দিয়েছে)। `.exe` ফাইলগুলো আপলোড করবে **GitHub Releases**-এ।

---

## ধাপ ১ — GitHub-এ নতুন Repo তৈরি করো
1. [github.com/new](https://github.com/new) এ যাও।
2. Repository name দাও: **`ananta-apps`** (অন্য নাম দিলে `assets/js/config.js`-এ `repoName` বদলে নিও)।
3. Visibility রাখো: **Public** (GitHub Pages ফ্রি-তে পাবলিক repo-তে চালু হয়)।
4. `Create repository` ক্লিক করো।

## ধাপ ২ — `config.js`-এ GitHub username সেট করা আছে ✅
`assets/js/config.js`-এ আগেই তোমার username বসানো আছে:

```js
githubUsername: "ananta332",
repoName: "ananta-apps",
```

## ধাপ ৩ — ওয়েবসাইট ফাইল আপলোড করো
তুমি ২ভাবে আপলোড করতে পারো:

**সহজ উপায় (কোনো Git ইনস্টল ছাড়াই ব্রাউজার থেকে):**
1. তোমার নতুন `ananta-apps` repo-তে **uploading an existing file** লিংকে ক্লিক করো।
2. `D:\All project\ananta-portfolio` ফোল্ডারের **ভেতরের** সব ফাইল ও `assets` ফোল্ডার টেনে ছেড়ে দাও (`index.html`, `README.md`, `GITHUB_SETUP.md`, `.gitignore`, `assets/`)।
3. `Commit changes` ক্লিক করো।

**অথবা Git ইনস্টল থাকলে টার্মিনালে:**
```powershell
cd "D:\All project\ananta-portfolio"
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/ananta332/ananta-apps.git
git push -u origin main
```

## ধাপ ৪ — GitHub Pages চালু করো
1. Repo → **Settings** → বাঁ পাশে **Pages**।
2. **Build and deployment** → Source: **Deploy from a branch**।
3. Branch: **`main`**, Folder: **`/ (root)`** সিলেক্ট করে **Save** দাও।
4. ১-২ মিনিট পর তোমার লাইভ লিংক তৈরি হয়ে যাবে:
   `https://ananta332.github.io/ananta-apps/`

## ধাপ ৫ — ৩টি `.exe` ইনস্টলার GitHub Releases-এ আপলোড করো
Repo-এর ডান পাশে **Releases** → **Create a new release** এ গিয়ে নিচের ৩টি রিলিজ বানাও (**Tag নামগুলো একদম হুবহু** রেখো):

| অ্যাপ | Tag | আপলোড করার লোকাল ফাইল |
| --- | --- | --- |
| Potato Minecraft Launcher | `potato-mc-v5.0.0` | `D:\All project\Potato Minecraft Launcher\minecraft exe\Potato Minecraft Launcher Setup.exe` |
| ADM Pro | `adm-pro-v7.0` | `D:\All project\ADM\ADM exe\ADM_Pro_Setup.exe` |
| ABS Studio | `abs-studio-v1.0` | `D:\All project\ABS\ABS setup\ABS_Setup.exe` |

> **ছোট টিপস:** GitHub Releases আপলোডের সময় `Potato Minecraft Launcher Setup.exe` ফাইলের স্পেসগুলো নিজে থেকেই ডট (`.`) বানিয়ে `Potato.Minecraft.Launcher.Setup.exe` করে দেয়—`config.js`-এ আগেই ওটা দেওয়া আছে, তাই ডাউনলোড বাটন সরাসরি কাজ করবে!

### SHA-256 Checksum (চাইলে Release description-এ পেস্ট করতে পারো)
- **Potato Minecraft Launcher Setup.exe** (`34.4 MB`): `53e6eaa5d2b39c19b536c0d521f99c8cb4e29c335a0a50cc956918637e03176d`
- **ADM_Pro_Setup.exe** (`53.2 MB`): `78b619c0cd40c25d0cd5050bfb9677784c9540cda677c4a3a1b46f6062c9b86f`
- **ABS_Setup.exe** (`100.8 MB`): `7ff951881e0b403225e1d465aef1bc6d1564b358a63d0f61c56a1c85171de09c`
