# Play Store Submission — Smart Gram Panchayat

## App Details
| Field | Value |
|---|---|
| Package Name | `com.nexbuild.smartpanchayat` |
| App Name | Smart Gram Panchayat |
| Version | 1.0.0 (versionCode: 1) |
| Category | Productivity / Government |
| Content Rating | Everyone |
| Price | Free |

---

## Store Listing

### App Name (30 chars)
```
Smart Gram Panchayat
```

### Short Description (80 chars)
```
ग्रामपंचायत सेवा — तक्रारी, दस्तऐवज, नोटीस एकाच ठिकाणी | Digital GP Services
```

### Full Description
```
🌾 Smart Gram Panchayat — Digital Governance for Every Village

Bring your Gram Panchayat to your phone. File complaints, download certificates,
pay water bills, and receive official village notices — all in Marathi, Hindi,
and English.

✅ FILE COMPLAINTS
Report road damage, broken streetlights, water supply issues, and more.
Get a complaint number and track resolution status in real time.

📄 DOWNLOAD CERTIFICATES
Apply for Birth Certificate, Death Certificate, Income Certificate, and
Residence Certificate online. Download verified PDFs directly to your phone
— no office visits needed.

💧 PAY WATER BILLS
View your water tax dues and pay online. Get an instant digital receipt.

📢 VILLAGE NOTICES
Receive official Gram Sabha announcements, government scheme updates, and
panchayat notices the moment they are published.

🏛️ GOVERNMENT SCHEMES
Browse 20+ central and state government schemes including PM Kisan Yojana,
Pradhan Mantri Awas Yojana, and more. Check eligibility and apply directly.

🤖 AI ASSISTANT
Ask questions in Marathi or Hindi and get instant answers about your
complaint status, required documents, and scheme eligibility.

HOW TO START:
1. Enter your mobile number and verify with OTP
2. Select your Gram Panchayat
3. Start using all services for free

✔ Free for all citizens
✔ Available in Marathi, Hindi & English
✔ Works on Android 5.0+
✔ Secure OTP login — no password needed
✔ Made in India 🇮🇳

Currently serving: Nerle, Kole, Yewalewadi (Valva-Islampur, Sangli District,
Maharashtra)
```

---

## Graphics Required

| Asset | Size | Status |
|---|---|---|
| App Icon | 512×512 PNG, no alpha, no rounded corners | ⬜ TODO |
| Feature Graphic | 1024×500 PNG | ⬜ TODO |
| Phone Screenshot 1 | 1080×1920 PNG — Home screen (village SVG + theme) | ⬜ TODO |
| Phone Screenshot 2 | 1080×1920 PNG — Complaint filing screen | ⬜ TODO |
| Phone Screenshot 3 | 1080×1920 PNG — Documents screen | ⬜ TODO |
| Phone Screenshot 4 | 1080×1920 PNG — Notices screen | ⬜ TODO |

---

## Privacy Policy
- **URL:** `https://yourdomain.com/privacy.html`
- **File:** `web/privacy.html`
- Update the email addresses in the file (`grampanchayat.in` → your actual domain)

---

## Data Safety Form Answers

### Does your app collect or share any of the required user data types?
**Yes**

### Data Collected
| Data Type | Collected | Shared | Purpose | Optional? |
|---|---|---|---|---|
| Name | Yes | No | App functionality | No |
| Phone number | Yes | No | Account management (OTP login) | No |
| Approximate location | Yes | No | App functionality (complaint tagging) | Yes — only when filing complaint |
| User IDs | Yes | No | App functionality | No |
| Photos / videos | Yes | No | App functionality (complaint attachments) | Yes |
| Crash logs | Yes | No | Analytics | No |

### Security Practices
| Question | Answer |
|---|---|
| Is all user data encrypted in transit? | **Yes** |
| Do you provide a way for users to request data deletion? | **Yes** |

---

## App Access (for Google Review)

Provide these test credentials in Play Console → App content → App access:

```
Test Mobile Number: [your test number]
OTP: [use a static test OTP or real number]
Demo Village: Nerle (select from village list)
Demo User Name: Test User
```

> Google reviewers must be able to access all app features without a real
> Indian mobile number. Consider adding a "Demo / Skip Login" button before
> production release, or provide a fully pre-registered test account.

---

## Permissions Justification

| Permission | Justification for Play Console |
|---|---|
| `CAMERA` | Required to attach photos when filing civic complaints (e.g. road damage, broken streetlight) |
| `READ_EXTERNAL_STORAGE` | Required to upload supporting documents for certificate applications |
| `WRITE_EXTERNAL_STORAGE` | Required to save downloaded government certificates to device |
| `ACCESS_FINE_LOCATION` | Required to auto-tag complaint location. Accessed only when citizen actively files a complaint. Not used in background. |
| `ACCESS_COARSE_LOCATION` | Fallback location for complaint tagging when precise GPS is unavailable |
| `VIBRATE` | Required for push notification vibration alerts on complaint/document status updates |
| `RECEIVE_BOOT_COMPLETED` | Required to re-register push notification channel after device restarts |

---

## Release Track Checklist

- [ ] Build AAB: `eas build --platform android --profile production`
- [ ] Download AAB from expo.dev and back up the signing keystore
- [ ] Upload AAB to **Internal Testing** track
- [ ] Install on real device via Internal Testing link and test:
  - [ ] OTP login works
  - [ ] Village selection works
  - [ ] Home screen loads with correct village theme
  - [ ] Complaint filing works
  - [ ] Documents screen works
  - [ ] Notices load
  - [ ] Back button behaves correctly throughout
- [ ] Promote to **Closed Testing (Alpha)**
- [ ] Promote to **Open Testing (Beta)**
- [ ] Promote to **Production** — start at 20% rollout

---

## Web Pages
| Page | File | Deploy to |
|---|---|---|
| Landing Page | `web/index.html` | `https://yourdomain.com/` |
| Privacy Policy | `web/privacy.html` | `https://yourdomain.com/privacy.html` |
| Apache config | `web/.htaccess` | Upload with files — disables directory listing |

---

## Language Translations for Store Listing

### Hindi (hi)
**App Name:** Smart Gram Panchayat  
**Short Description:**
```
ग्राम पंचायत सेवाएं — शिकायत, दस्तावेज़, नोटिस एक ही जगह | Digital GP Services
```

### Marathi (mr)
**App Name:** स्मार्ट ग्रामपंचायत  
**Short Description:**
```
ग्रामपंचायत सेवा — तक्रारी, दस्तऐवज, नोटीस एकाच ठिकाणी | Digital GP Services
```
