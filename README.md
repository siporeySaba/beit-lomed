# בית לומד

אתר משחקי לימוד לילדים בעברית, לפי גילאים: ספירה ואותיות לגן, חיבור וכפל, שברים לכיתה ה׳ ולכיתה ז׳, מילים באנגלית (כרטיסיות עם השמעה, התאמה, הקשבה וזיכרון), הכתבה בעברית, ודפי חזרה.

משפחות נכנסות עם חשבון Google ובונות רשימות משלהן להכתבה ולאנגלית. רשימה חדשה פרטית. אם מסמנים "לשתף עם כולם", היא מופיעה בספרייה המשותפת ואפשר לשלוח קישור ישיר אליה.

## מבנה

| קובץ | מה יש בו |
|---|---|
| `index.html` | כל האתר: עיצוב, משחקים, רשימות וניתוב |
| `js/cloud.js` | חיבור ל־Firebase: כניסה עם Google ושמירת רשימות ב־Firestore |
| `firebase-config.js` | הגדרות הפרויקט ב־Firebase. כשהערך `null`, האתר עובד בלי חשבונות ושומר רק במכשיר |
| `firestore.rules` | כללי האבטחה: כל משפחה רואה ועורכת רק את הרשימות שלה, ורשימות משותפות פתוחות לקריאה |
| `worksheets/` | קבצי דפי החזרה (PDF או תמונות) |

## הפעלה במחשב

```powershell
npx --yes serve .
```

ואז פותחים את הכתובת שמופיעה (בדרך כלל http://localhost:3000).

## חיבור ל־Firebase (פעם אחת)

1. ב־[Firebase Console](https://console.firebase.google.com) יוצרים פרויקט חדש.
2. **Authentication** ← Get started ← Sign-in method ← מפעילים **Google**.
3. **Authentication** ← Settings ← Authorized domains ← מוסיפים את הדומיין של האתר, למשל `USERNAME.github.io`.
4. **Firestore Database** ← Create database (Production mode, אזור `europe-west`).
5. **Firestore** ← Rules ← מדביקים את התוכן של `firestore.rules` ← Publish.
6. **Project settings** ← Your apps ← מוסיפים Web app ← מעתיקים את `firebaseConfig` לקובץ `firebase-config.js`.

## פרסום ב־GitHub Pages

ב־GitHub: Settings ← Pages ← Source: Deploy from a branch ← `main` / root. האתר יעלה בכתובת `https://USERNAME.github.io/beit-lomed/`.

## הוספת דף חזרה

שמים את הקובץ בתיקייה `worksheets/` ומוסיפים שורה למערך `WS` ב־`index.html`:

```js
{t:'שברים: דף 1', cat:'חשבון', age:'ef', href:'worksheets/fractions-1.pdf'}
```

גילאים: `gan` גן, `ab` א׳–ב׳, `cd` ג׳–ד׳, `ef` ה׳–ו׳, `zh` ז׳–ח׳.

## ניהול האתר (מנהל־על)

1. נכנסים לאתר עם חשבון Google ופותחים את `#admin` (או את הקישור "ניהול").
2. העמוד מציג את המזהה (UID) של החשבון. מעתיקים אותו.
3. ב-Firebase Console › Firestore Database › Data: יוצרים אוסף בשם `admins`, ובו מסמך שה-Document ID שלו הוא ה-UID. אפשר לתת לו שדה אחד, למשל `name`.
4. מרעננים את האתר. בפינת ההורים (גלגל השיניים למעלה) מופיע "ניהול האתר".

בעמוד הניהול: דיווחים על רשימות, הסתרה ומחיקה של רשימות משותפות, המלצה על רשימה, חסימת משתמש משיתוף, הסתרת משחקים מהאתר, והודעה שמופיעה לכולם בעמוד הבית.
