# מערכת ניהול תלמידים

מערכת לניהול תלמידים ומטלות עבור מורים, בנויה עם React + Node.js + MySQL.

---

## טכנולוגיות

**Client:** React, Vite  
**Server:** Node.js, Express  
**DB:** MySQL, Prisma ORM  

---

## מבנה הפרויקט

```
my_try/
├── client/         # צד לקוח - React
│   └── src/
│       ├── api.js          # כל הקריאות לשרת
│       ├── AuthContext.jsx  # ניהול מצב התחברות
│       ├── App.jsx
│       ├── login.jsx
│       ├── Dashboard.jsx
│       ├── StudentEdit.jsx
│       ├── task.jsx
│       └── validation.ts
├── server/         # צד שרת - Express
│   ├── routes/
│   │   ├── teachers.js
│   │   ├── students.js
│   │   ├── tasks.js
│   │   └── studentTasks.js
│   ├── prisma/
│   │   └── schema.prisma
│   ├── prismaClient.js
│   └── index.js
└── package.json    # הרצה משותפת
```

---

## התקנה והרצה

### דרישות מקדימות
- Node.js
- MySQL מותקן ורץ

### שלבי התקנה

**1. שכפל את הפרויקט והיכנס לתיקייה:**
```bash
git clone <repo-url>
cd my_try
```

**2. התקן תלויות בכל התיקיות:**
```bash
npm install
cd client && npm install
cd ../server && npm install
```

**3. הגדר את משתני הסביבה:**

צור קובץ `server/.env`:
```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/DB_NAME"
```

**4. צור את הטבלאות ב־DB:**
```bash
cd server
npx prisma migrate dev
```

**5. הרץ את הפרויקט:**
```bash
cd ..
npm run dev
```

הקליינט רץ על `http://localhost:5173`  
השרת רץ על `http://localhost:8080`

---

## API Endpoints

| Method | Route | תיאור |
|--------|-------|-------|
| POST | `/api/teachers/login` | התחברות מורה |
| POST | `/api/teachers` | הוספת מורה |
| GET | `/api/students/teacher/:id` | תלמידים של מורה |
| POST | `/api/students` | הוספת תלמיד |
| PUT | `/api/students/:id` | עדכון תלמיד |
| DELETE | `/api/students/:id` | מחיקת תלמיד |
| GET | `/api/tasks` | כל המטלות |
| POST | `/api/tasks` | הוספת מטלה |
| PUT | `/api/tasks/:id` | עדכון מטלה |
| DELETE | `/api/tasks/:id` | מחיקת מטלה |
| GET | `/api/student-tasks/student/:id` | מטלות של תלמיד |
| POST | `/api/student-tasks` | שיוך מטלה לתלמיד |
| PUT | `/api/student-tasks/student/:studentId/task/:taskId` | עדכון ציון |
| DELETE | `/api/student-tasks/student/:studentId/task/:taskId` | מחיקת שיוך |

---

## יצירת מורה ראשון

המערכת לא כוללת מסך הרשמה, לכן יש ליצור מורה ידנית לפני ההתחברות הראשונה.

**אפשרות א׳ — Prisma Studio (הכי פשוט):**
```bash
cd server
npx prisma studio
```
פותח ממשק גרפי בדפדפן — היכנס לטבלת `Teacher` ולחץ על `Add record`.

**אפשרות ב׳ — בקשת POST (Postman / Thunder Client):**
```
POST http://localhost:8080/api/teachers
Content-Type: application/json

{
  "name": "שם המורה",
  "idNumber": "123456789"
}
```

---

## פונקציונליות

- **התחברות מורה** — באמצעות שם ותעודת זהות
- **ניהול תלמידים** — הוספה, עריכה ומחיקה
- **ניהול מטלות** — שיוך מטלות לתלמידים ועדכון ציונים
- **ולידציה** — בדיקת תקינות שדות בצד הלקוח
