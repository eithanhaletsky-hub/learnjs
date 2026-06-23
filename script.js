// ===== LESSON DATA =====
const lessons = [
  {
    id: 'intro',
    number: 1,
    title: 'מה זה JavaScript?',
    subtitle: 'היכרות עם שפת התכנות הפופולרית בעולם',
    explanation: `
      <p class="explanation">
        <strong>JavaScript</strong> היא שפת התכנות הכי פופולרית בעולם. היא רצה בדפדפן שלך ומאפשרת ליצור אתרים אינטראקטיביים ודינמיים.
      </p>
      <p class="explanation">
        JavaScript הומצאה ב-1995 על ידי Brendan Eich, והיום היא משמשת לא רק לאתרים - אלא גם לאפליקציות, שרתים, משחקים ועוד.
      </p>
      <div class="key-points">
        <h4>🔑 נקודות מפתח</h4>
        <ul>
          <li>JavaScript רצה בכל דפדפן - אין צורך להתקין כלום</li>
          <li>היא שפה דינמית - לא צריך להגדיר סוגי משתנים מראש</li>
          <li>אפשר לראות תוצאות מיד בדפדפן</li>
          <li>היא שפה חיונית לכל מפתח ווב</li>
        </ul>
      </div>
    `,
    examples: [
      {
        title: 'התוכנית הראשונה שלך',
        code: `// שורה זו היא הערה - המחשב מתעלם ממנה\n\n// הדפסה לקונסול - הפלט שלנו\nconsole.log("!שלום עולם");\nconsole.log("!אני לומד JavaScript");`,
      }
    ],
    exercise: {
      title: 'תרגיל ראשון',
      description: 'כתוב קוד שמדפיס את השם שלך לקונסול',
      initialCode: `// כתוב כאן קוד שמדפיס את השם שלך\n`,
      hint: 'השתמש ב-console.log("השם שלך")',
      check: (output) => output.trim().length > 0,
      successMsg: 'מעולה! הצלחת להדפיס את השם שלך! 🎉',
      failMsg: 'נסה שוב - צריך להדפיס משהו עם console.log()'
    },
    quiz: {
      question: 'מה הפלט של console.log(2 + 3)?',
      options: ['"2 + 3"', '5', '23', 'שגיאה'],
      correct: 1,
      explanation: 'JavaScript מחשב את הביטוי 2 + 3 ומחזיר 5'
    }
  },
  {
    id: 'variables',
    number: 2,
    title: 'משתנים - Variables',
    subtitle: 'איך לשמור מידע בזיכרון',
    explanation: `
      <p class="explanation">
        <strong>משתנה</strong> הוא כמו קופסה שבה אנחנו שומרים מידע. אנחנו נותנים לקופסה שם, ואז אפשר להשתמש בשם הזה כדי לגשת למידע.
      </p>
      <p class="explanation">
        ב-JavaScript יש 3 דרכים להגדיר משתנה:
      </p>
      <table class="info-table">
        <thead>
          <tr>
            <th>מילת מפתח</th>
            <th>שימוש</th>
            <th>אפשר לשנות?</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>let</code></td>
            <td>משתנה רגיל</td>
            <td>✅ כן</td>
          </tr>
          <tr>
            <td><code>const</code></td>
            <td>קבוע - ערך שלא משתנה</td>
            <td>❌ לא</td>
          </tr>
          <tr>
            <td><code>var</code></td>
            <td>הדרך הישנה (לא מומלץ)</td>
            <td>✅ כן</td>
          </tr>
        </tbody>
      </table>
      <div class="key-points">
        <h4>🔑 כללי שמות משתנים</h4>
        <ul>
          <li>שם משתנה חייב להתחיל באות, $ או _</li>
          <li>לא יכול להכיל רווחים</li>
          <li>רגיש לאותיות גדולות/קטנות (case-sensitive)</li>
          <li>מקובל להשתמש ב-camelCase: למשל myName</li>
        </ul>
      </div>
    `,
    examples: [
      {
        title: 'הגדרת משתנים',
        code: `// let - משתנה שאפשר לשנות\nlet age = 15;\nconsole.log(age); // 15\n\nage = 16; // שינוי הערך\nconsole.log(age); // 16\n\n// const - קבוע שלא אפשר לשנות\nconst name = "Eithan";\nconsole.log(name); // "Eithan"\n\n// name = "Dan"; // ❌ שגיאה! אי אפשר לשנות const`,
      },
      {
        title: 'שימוש במשתנים',
        code: `let firstName = "Eithan";\nlet lastName = "H";\nlet fullName = firstName + " " + lastName;\n\nconsole.log(fullName); // "Eithan H"\n\nlet price = 50;\nlet quantity = 3;\nlet total = price * quantity;\n\nconsole.log("Total: " + total); // "Total: 150"`,
      }
    ],
    exercise: {
      title: 'תרגיל משתנים',
      description: 'צור משתנה בשם myAge עם הגיל שלך, ומשתנה בשם myCity עם העיר שלך. הדפס את שניהם.',
      initialCode: `// צור את המשתנים כאן\n\n\n// הדפס אותם\n`,
      hint: 'השתמש ב-let myAge = 15; ואז console.log(myAge);',
      check: (output) => output.includes('\n') || output.trim().split(/\s+/).length >= 2,
      successMsg: 'יופי! יצרת משתנים והדפסת אותם! 💪',
      failMsg: 'צריך להדפיס לפחות שני דברים - את הגיל ואת העיר'
    },
    quiz: {
      question: 'מה ההבדל בין let ל-const?',
      options: [
        'let למספרים, const למחרוזות',
        'let אפשר לשנות, const לא',
        'const מהיר יותר',
        'אין הבדל'
      ],
      correct: 1,
      explanation: 'let מאפשר לשנות את הערך אחרי ההגדרה, const לא'
    }
  },
  {
    id: 'datatypes',
    number: 3,
    title: 'סוגי נתונים - Data Types',
    subtitle: 'הסוגים השונים של מידע ב-JavaScript',
    explanation: `
      <p class="explanation">
        ב-JavaScript יש מספר סוגי נתונים בסיסיים. חשוב להבין אותם כי הם משפיעים על איך שאנחנו עובדים עם המידע.
      </p>
      <table class="info-table">
        <thead>
          <tr>
            <th>סוג</th>
            <th>דוגמה</th>
            <th>הסבר</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>String</code></td>
            <td><code>"hello"</code></td>
            <td>טקסט - מחרוזת</td>
          </tr>
          <tr>
            <td><code>Number</code></td>
            <td><code>42, 3.14</code></td>
            <td>מספרים (שלמים ועשרוניים)</td>
          </tr>
          <tr>
            <td><code>Boolean</code></td>
            <td><code>true / false</code></td>
            <td>ערך אמת/שקר</td>
          </tr>
          <tr>
            <td><code>undefined</code></td>
            <td><code>undefined</code></td>
            <td>משתנה שלא קיבל ערך</td>
          </tr>
          <tr>
            <td><code>null</code></td>
            <td><code>null</code></td>
            <td>ערך ריק בכוונה</td>
          </tr>
        </tbody>
      </table>
      <div class="key-points">
        <h4>🔑 טיפ חשוב: typeof</h4>
        <ul>
          <li>אפשר לבדוק את הסוג של ערך עם <strong>typeof</strong></li>
          <li>מחרוזות חייבות להיות בתוך גרשיים (כפולים או בודדים)</li>
          <li>JavaScript היא dynamically typed - הסוג נקבע אוטומטית</li>
        </ul>
      </div>
    `,
    examples: [
      {
        title: 'סוגי נתונים בסיסיים',
        code: `// String - מחרוזת (טקסט)\nlet greeting = "שלום!";\nconsole.log(typeof greeting); // "string"\n\n// Number - מספר\nlet age = 15;\nlet pi = 3.14;\nconsole.log(typeof age); // "number"\n\n// Boolean - אמת/שקר\nlet isStudent = true;\nlet isRaining = false;\nconsole.log(typeof isStudent); // "boolean"\n\n// undefined - לא הוגדר\nlet x;\nconsole.log(x); // undefined\nconsole.log(typeof x); // "undefined"`,
      },
      {
        title: 'Template Literals - הדרך המודרנית לשלב טקסט',
        code: 'let name = "Eithan";\nlet age = 15;\n\n// הדרך הישנה - חיבור מחרוזות\nconsole.log("שמי " + name + " ואני בן " + age);\n\n// הדרך החדשה - Template Literals (בגרש הפוך `)\nconsole.log(`שמי ${name} ואני בן ${age}`);\n\n// אפשר גם לחשב בתוך ${}:\nconsole.log(`בעוד 5 שנים אהיה בן ${age + 5}`);',
      }
    ],
    exercise: {
      title: 'תרגיל סוגי נתונים',
      description: 'צור 3 משתנים: שם (מחרוזת), גיל (מספר), ו-isStudent (בוליאני). הדפס את הסוג של כל אחד עם typeof.',
      initialCode: `// צור 3 משתנים מסוגים שונים\n\n\n// הדפס את typeof של כל אחד\n`,
      hint: 'console.log(typeof myVar) ידפיס את סוג המשתנה',
      check: (output) => output.includes('string') && output.includes('number') && output.includes('boolean'),
      successMsg: 'מצוין! עכשיו אתה מבין את סוגי הנתונים! 🌟',
      failMsg: 'צריך להדפיס typeof של 3 סוגים שונים: string, number, boolean'
    },
    quiz: {
      question: 'מה יחזיר typeof "42"?',
      options: ['number', 'string', 'integer', 'NaN'],
      correct: 1,
      explanation: '"42" הוא בתוך גרשיים, אז הוא מחרוזת (string), לא מספר'
    }
  },
  {
    id: 'operators',
    number: 4,
    title: 'אופרטורים - Operators',
    subtitle: 'חישובים והשוואות',
    explanation: `
      <p class="explanation">
        <strong>אופרטורים</strong> מאפשרים לנו לבצע חישובים, השוואות ופעולות לוגיות על ערכים.
      </p>
      <table class="info-table">
        <thead>
          <tr><th>סוג</th><th>אופרטורים</th><th>דוגמה</th></tr>
        </thead>
        <tbody>
          <tr><td>חשבון</td><td><code>+ - * / % **</code></td><td><code>10 % 3 = 1</code></td></tr>
          <tr><td>השוואה</td><td><code>=== !== > < >= <=</code></td><td><code>5 === 5 → true</code></td></tr>
          <tr><td>לוגי</td><td><code>&& || !</code></td><td><code>true && false → false</code></td></tr>
          <tr><td>השמה</td><td><code>= += -= *= /=</code></td><td><code>x += 5 (x = x + 5)</code></td></tr>
        </tbody>
      </table>
      <div class="key-points">
        <h4>🔑 === מול ==</h4>
        <ul>
          <li><strong>===</strong> בודק ערך וגם סוג (מומלץ תמיד!)</li>
          <li><strong>==</strong> בודק רק ערך (יכול להפתיע)</li>
          <li>"5" == 5 → true (כי ממיר אוטומטית)</li>
          <li>"5" === 5 → false (סוגים שונים!)</li>
        </ul>
      </div>
    `,
    examples: [
      {
        title: 'אופרטורים חשבוניים',
        code: `let a = 10;\nlet b = 3;\n\nconsole.log(a + b);  // 13  - חיבור\nconsole.log(a - b);  // 7   - חיסור\nconsole.log(a * b);  // 30  - כפל\nconsole.log(a / b);  // 3.33 - חילוק\nconsole.log(a % b);  // 1   - שארית\nconsole.log(a ** b); // 1000 - חזקה (10³)\n\n// קיצורים שימושיים\nlet count = 0;\ncount++;      // count = 1\ncount++;      // count = 2\ncount += 5;   // count = 7\nconsole.log(count); // 7`,
      },
      {
        title: 'השוואות ולוגיקה',
        code: `let age = 15;\n\nconsole.log(age > 18);   // false\nconsole.log(age >= 15);  // true\nconsole.log(age === 15); // true\nconsole.log(age !== 20); // true\n\n// אופרטורים לוגיים\nlet isStudent = true;\nlet hasID = true;\n\n// && - וגם (שניהם צריכים להיות true)\nconsole.log(isStudent && hasID); // true\n\n// || - או (לפחות אחד true)\nconsole.log(age > 18 || isStudent); // true\n\n// ! - הפוך\nconsole.log(!isStudent); // false`,
      }
    ],
    exercise: {
      title: 'תרגיל אופרטורים',
      description: 'חשב את הממוצע של 3 מספרים: 85, 92 ו-78. שמור את התוצאה במשתנה average והדפס אותו.',
      initialCode: `let a = 85;\nlet b = 92;\nlet c = 78;\n\n// חשב ממוצע והדפס\n`,
      hint: 'ממוצע = (a + b + c) / 3',
      check: (output) => output.trim() === '85' || output.includes('85'),
      successMsg: 'נכון! הממוצע הוא 85! 🎯',
      failMsg: 'נסה שוב - ממוצע = סכום המספרים חלקי כמות המספרים'
    },
    quiz: {
      question: 'מה הערך של "5" === 5?',
      options: ['true', 'false', 'undefined', 'שגיאה'],
      correct: 1,
      explanation: '=== בודק גם ערך וגם סוג. "5" הוא string ו-5 הוא number - לכן false'
    }
  },
  {
    id: 'strings',
    number: 5,
    title: 'מחרוזות - Strings',
    subtitle: 'עבודה עם טקסט',
    explanation: `
      <p class="explanation">
        <strong>מחרוזת (String)</strong> היא רצף של תווים - כלומר טקסט. מחרוזות הן אחד הסוגים הכי נפוצים ב-JavaScript, ויש הרבה מתודות שימושיות לעבוד איתן.
      </p>
      <div class="key-points">
        <h4>🔑 מתודות חשובות של מחרוזות</h4>
        <ul>
          <li><strong>.length</strong> - אורך המחרוזת</li>
          <li><strong>.toUpperCase()</strong> - להמיר לאותיות גדולות</li>
          <li><strong>.toLowerCase()</strong> - להמיר לאותיות קטנות</li>
          <li><strong>.includes("text")</strong> - האם מכיל טקסט מסוים</li>
          <li><strong>.slice(start, end)</strong> - לחתוך חלק מהמחרוזת</li>
          <li><strong>.split("sep")</strong> - לפצל מחרוזת למערך</li>
          <li><strong>.trim()</strong> - להסיר רווחים מהקצוות</li>
          <li><strong>.replace("old", "new")</strong> - להחליף טקסט</li>
        </ul>
      </div>
    `,
    examples: [
      {
        title: 'מתודות של מחרוזות',
        code: `let text = "Hello, JavaScript!";\n\nconsole.log(text.length);        // 18\nconsole.log(text.toUpperCase()); // "HELLO, JAVASCRIPT!"\nconsole.log(text.toLowerCase()); // "hello, javascript!"\nconsole.log(text.includes("Java")); // true\nconsole.log(text.indexOf("Java"));  // 7\n\n// חיתוך\nconsole.log(text.slice(0, 5));   // "Hello"\nconsole.log(text.slice(7));      // "JavaScript!"\n\n// החלפה\nconsole.log(text.replace("Hello", "Hi")); // "Hi, JavaScript!"`,
      },
      {
        title: 'Template Literals ופעולות על מחרוזות',
        code: `let firstName = "eithan";\nlet formatted = firstName[0].toUpperCase() + firstName.slice(1);\nconsole.log(formatted); // "Eithan"\n\n// פיצול מחרוזת\nlet fruits = "apple,banana,orange";\nlet arr = fruits.split(",");\nconsole.log(arr); // ["apple", "banana", "orange"]\n\n// בדיקת תחילה/סיום\nlet email = "user@gmail.com";\nconsole.log(email.endsWith(".com"));   // true\nconsole.log(email.startsWith("user")); // true\n\n// חזרה\nconsole.log("ha".repeat(3)); // "hahaha"`,
      }
    ],
    exercise: {
      title: 'תרגיל מחרוזות',
      description: 'קח את המחרוזת "hello world" והדפס אותה כש: (1) האות הראשונה גדולה (2) כל האותיות גדולות',
      initialCode: `let text = "hello world";\n\n// 1. אות ראשונה גדולה\n\n// 2. כל האותיות גדולות\n`,
      hint: 'השתמש ב-text[0].toUpperCase() + text.slice(1) לאות ראשונה, ו-text.toUpperCase() לכולן',
      check: (output) => output.includes('Hello') && output.includes('HELLO WORLD'),
      successMsg: 'מעולה! אתה שולט במחרוזות! 💪',
      failMsg: 'צריך להדפיס "Hello world" ו-"HELLO WORLD"'
    },
    quiz: {
      question: 'מה מחזיר "JavaScript".slice(0, 4)?',
      options: ['Java', 'JavaS', 'Jav', 'script'],
      correct: 0,
      explanation: 'slice(0, 4) מחזיר תווים ממיקום 0 עד 3 (לא כולל 4) = "Java"'
    }
  },
  {
    id: 'conditionals',
    number: 6,
    title: 'תנאים - if / else',
    subtitle: 'קבלת החלטות בקוד',
    explanation: `
      <p class="explanation">
        <strong>תנאים</strong> מאפשרים לקוד שלנו לקבל החלטות. בהתאם לתנאי מסוים, הקוד יריץ קטע אחד או אחר.
      </p>
      <p class="explanation">
        זה כמו בחיים: <em>"אם יורד גשם, קח מטריה. אחרת, לך בלי"</em>.
      </p>
      <div class="key-points">
        <h4>🔑 מבנה תנאי</h4>
        <ul>
          <li><strong>if</strong> - אם התנאי נכון, הריצו את הקוד</li>
          <li><strong>else if</strong> - תנאי נוסף לבדוק</li>
          <li><strong>else</strong> - אם אף תנאי לא התקיים</li>
          <li><strong>switch</strong> - כשיש הרבה ערכים אפשריים</li>
          <li><strong>Ternary</strong> - קיצור: condition ? yes : no</li>
        </ul>
      </div>
    `,
    examples: [
      {
        title: 'if, else if, else',
        code: `let grade = 85;\n\nif (grade >= 90) {\n  console.log("מצוין! 🌟");\n} else if (grade >= 80) {\n  console.log("טוב מאוד! 👏");\n} else if (grade >= 70) {\n  console.log("טוב 👍");\n} else if (grade >= 60) {\n  console.log("עובר 😐");\n} else {\n  console.log("נכשל 😞");\n}\n// Output: "!טוב מאוד 👏"`,
      },
      {
        title: 'Ternary Operator וחיבור תנאים',
        code: `let age = 15;\n\n// Ternary - תנאי בשורה אחת\nlet status = age >= 18 ? "בוגר" : "קטין";\nconsole.log(status); // "קטין"\n\n// שילוב תנאים\nlet hasLicense = false;\n\nif (age >= 18 && hasLicense) {\n  console.log("אפשר לנהוג 🚗");\n} else if (age >= 18 && !hasLicense) {\n  console.log("לך להוציא רישיון!");\n} else {\n  console.log("צעיר מדי לנהיגה");\n}\n// Output: "צעיר מדי לנהיגה"`,
      }
    ],
    exercise: {
      title: 'תרגיל תנאים',
      description: 'כתוב תוכנית שבודקת מספר: אם הוא חיובי תדפיס "positive", אם שלילי "negative", ואם אפס "zero".',
      initialCode: `let num = -5;\n\n// כתוב את התנאים כאן\n`,
      hint: 'השתמש ב-if (num > 0) ... else if (num < 0) ... else ...',
      check: (output) => output.trim().toLowerCase() === 'negative',
      successMsg: 'נכון! -5 הוא אכן שלילי! 🎯',
      failMsg: 'צריך להדפיס "negative" כי num שווה -5'
    },
    quiz: {
      question: 'מה ידפיס: let x = 0; if (x) { console.log("yes") } else { console.log("no") }',
      options: ['yes', 'no', 'undefined', 'שגיאה'],
      correct: 1,
      explanation: '0 נחשב ל-falsy ב-JavaScript, לכן התנאי לא מתקיים ונכנסים ל-else'
    }
  },
  {
    id: 'loops',
    number: 7,
    title: 'לולאות - Loops',
    subtitle: 'חזרה על פעולות',
    explanation: `
      <p class="explanation">
        <strong>לולאות</strong> מאפשרות לנו לחזור על קטע קוד מספר פעמים. במקום לכתוב את אותו קוד שוב ושוב, אנחנו אומרים למחשב "תחזור על זה X פעמים".
      </p>
      <div class="key-points">
        <h4>🔑 סוגי לולאות</h4>
        <ul>
          <li><strong>for</strong> - כשיודעים מראש כמה פעמים לחזור</li>
          <li><strong>while</strong> - כשהתנאי קובע מתי לעצור</li>
          <li><strong>do...while</strong> - כמו while, אבל רץ לפחות פעם אחת</li>
          <li><strong>for...of</strong> - לעבור על אלמנטים במערך</li>
          <li><strong>break</strong> - לצאת מהלולאה מיד</li>
          <li><strong>continue</strong> - לדלג לסיבוב הבא</li>
        </ul>
      </div>
    `,
    examples: [
      {
        title: 'for loop',
        code: `// ספירה מ-1 עד 5\nfor (let i = 1; i <= 5; i++) {\n  console.log("מספר: " + i);\n}\n// מספר: 1\n// מספר: 2\n// מספר: 3\n// מספר: 4\n// מספר: 5\n\n// סכום מספרים\nlet sum = 0;\nfor (let i = 1; i <= 10; i++) {\n  sum += i;\n}\nconsole.log("סכום 1-10: " + sum); // 55`,
      },
      {
        title: 'while, break ו-continue',
        code: `// while - חזור כל עוד התנאי נכון\nlet count = 0;\nwhile (count < 3) {\n  console.log("count = " + count);\n  count++;\n}\n\n// break - יציאה מהלולאה\nfor (let i = 0; i < 10; i++) {\n  if (i === 5) break; // עוצרים ב-5\n  console.log(i);\n}\n// 0, 1, 2, 3, 4\n\n// continue - דילוג\nfor (let i = 0; i < 6; i++) {\n  if (i % 2 === 0) continue; // דלג על זוגיים\n  console.log(i + " - אי-זוגי");\n}\n// 1, 3, 5`,
      }
    ],
    exercise: {
      title: 'תרגיל לולאות',
      description: 'כתוב לולאה שמדפיסה את כל המספרים הזוגיים מ-2 עד 10 (כולל).',
      initialCode: `// הדפס מספרים זוגיים מ-2 עד 10\n`,
      hint: 'השתמש ב-for ובדוק if (i % 2 === 0) או תתחיל מ-2 ותקפוץ ב-2',
      check: (output) => {
        const nums = output.trim().split('\n').map(n => parseInt(n.trim()));
        return JSON.stringify(nums) === JSON.stringify([2,4,6,8,10]);
      },
      successMsg: 'מעולה! הדפסת את כל הזוגיים! 🔄',
      failMsg: 'צריך להדפיס: 2, 4, 6, 8, 10 (כל אחד בשורה חדשה)'
    },
    quiz: {
      question: 'כמה פעמים תרוץ הלולאה: for (let i = 0; i < 3; i++)?',
      options: ['2 פעמים', '3 פעמים', '4 פעמים', 'אינסוף'],
      correct: 1,
      explanation: 'i מתחיל מ-0 ורץ כל עוד i < 3, אז: i=0, i=1, i=2 → 3 פעמים'
    }
  },
  {
    id: 'functions',
    number: 8,
    title: 'פונקציות - Functions',
    subtitle: 'קוד שאפשר להשתמש בו שוב ושוב',
    explanation: `
      <p class="explanation">
        <strong>פונקציה</strong> היא קטע קוד שמקבל שם, ואפשר להפעיל אותו כמה פעמים שרוצים. פונקציות עוזרות לנו לארגן את הקוד, למנוע חזרות, ולפשט דברים מורכבים.
      </p>
      <div class="key-points">
        <h4>🔑 סוגי פונקציות</h4>
        <ul>
          <li><strong>function declaration</strong> - ההגדרה הקלאסית</li>
          <li><strong>function expression</strong> - שמירה במשתנה</li>
          <li><strong>arrow function</strong> - הדרך המודרנית (=>)</li>
          <li><strong>parameters</strong> - ערכים שהפונקציה מקבלת</li>
          <li><strong>return</strong> - ערך שהפונקציה מחזירה</li>
        </ul>
      </div>
    `,
    examples: [
      {
        title: 'הגדרת פונקציות',
        code: `// Function Declaration\nfunction greet(name) {\n  return "שלום, " + name + "!";\n}\nconsole.log(greet("Eithan")); // "!שלום, Eithan"\n\n// Arrow Function (מודרני)\nconst add = (a, b) => a + b;\nconsole.log(add(5, 3)); // 8\n\n// פונקציה עם ערך ברירת מחדל\nfunction multiply(a, b = 2) {\n  return a * b;\n}\nconsole.log(multiply(5));    // 10 (b = 2)\nconsole.log(multiply(5, 3)); // 15`,
      },
      {
        title: 'פונקציות מתקדמות',
        code: '// פונקציה שמחזירה פונקציה\nfunction createGreeter(greeting) {\n  return (name) => `${greeting}, ${name}!`;\n}\n\nconst helloGreeter = createGreeter("Hello");\nconst hiGreeter = createGreeter("Hi");\n\nconsole.log(helloGreeter("Dan")); // "Hello, Dan!"\nconsole.log(hiGreeter("Noa"));    // "Hi, Noa!"\n\n// פונקציה מעשית\nfunction isEven(num) {\n  return num % 2 === 0;\n}\n\nconsole.log(isEven(4)); // true\nconsole.log(isEven(7)); // false',
      }
    ],
    exercise: {
      title: 'תרגיל פונקציות',
      description: 'כתוב פונקציה בשם max שמקבלת שני מספרים ומחזירה את הגדול ביניהם. בדוק אותה עם (10, 5) ועם (3, 7).',
      initialCode: `// כתוב פונקציה max\n\n\n// בדוק אותה\nconsole.log(max(10, 5));\nconsole.log(max(3, 7));`,
      hint: 'השתמש ב-if (a > b) return a; else return b; או ב-ternary operator',
      check: (output) => {
        const lines = output.trim().split('\n');
        return lines[0]?.trim() === '10' && lines[1]?.trim() === '7';
      },
      successMsg: 'מושלם! הפונקציה שלך עובדת נהדר! 🚀',
      failMsg: 'הפונקציה צריכה להחזיר 10 עבור (10,5) ו-7 עבור (3,7)'
    },
    quiz: {
      question: 'מה ההבדל בין parameter ל-argument?',
      options: [
        'אין הבדל',
        'parameter - בהגדרה, argument - בהפעלה',
        'argument - בהגדרה, parameter - בהפעלה',
        'parameter רק למספרים'
      ],
      correct: 1,
      explanation: 'parameter הוא המשתנה בהגדרת הפונקציה, argument הוא הערך שנשלח בהפעלה'
    }
  },
  {
    id: 'arrays',
    number: 9,
    title: 'מערכים - Arrays',
    subtitle: 'רשימות של נתונים',
    explanation: `
      <p class="explanation">
        <strong>מערך (Array)</strong> הוא רשימה מסודרת של ערכים. במקום ליצור 100 משתנים נפרדים, אנחנו שמים הכל במערך אחד ומגיעים לכל איבר לפי מיקומו (אינדקס).
      </p>
      <p class="explanation">
        ⚠️ חשוב: אינדקס מתחיל מ-<strong>0</strong>, לא מ-1!
      </p>
      <div class="key-points">
        <h4>🔑 מתודות חשובות של מערכים</h4>
        <ul>
          <li><strong>.push()</strong> - הוספה לסוף</li>
          <li><strong>.pop()</strong> - הסרה מהסוף</li>
          <li><strong>.unshift()</strong> - הוספה להתחלה</li>
          <li><strong>.shift()</strong> - הסרה מההתחלה</li>
          <li><strong>.map()</strong> - יצירת מערך חדש מתוך קיים</li>
          <li><strong>.filter()</strong> - סינון לפי תנאי</li>
          <li><strong>.find()</strong> - מציאת איבר ראשון שעומד בתנאי</li>
          <li><strong>.reduce()</strong> - צמצום מערך לערך אחד</li>
          <li><strong>.forEach()</strong> - ביצוע פעולה על כל איבר</li>
        </ul>
      </div>
    `,
    examples: [
      {
        title: 'יצירה ושימוש במערכים',
        code: `// יצירת מערך\nlet fruits = ["apple", "banana", "orange"];\nconsole.log(fruits[0]);     // "apple"\nconsole.log(fruits.length); // 3\n\n// הוספה והסרה\nfruits.push("grape");       // הוספה לסוף\nconsole.log(fruits); // ["apple","banana","orange","grape"]\n\nfruits.pop();               // הסרת האחרון\nconsole.log(fruits); // ["apple","banana","orange"]\n\n// בדיקות\nconsole.log(fruits.includes("banana")); // true\nconsole.log(fruits.indexOf("orange"));  // 2`,
      },
      {
        title: 'map, filter, reduce',
        code: `let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];\n\n// map - יצירת מערך חדש\nlet doubled = numbers.map(n => n * 2);\nconsole.log(doubled); // [2,4,6,8,10,12,14,16,18,20]\n\n// filter - סינון\nlet evens = numbers.filter(n => n % 2 === 0);\nconsole.log(evens); // [2, 4, 6, 8, 10]\n\n// reduce - סיכום\nlet sum = numbers.reduce((total, n) => total + n, 0);\nconsole.log(sum); // 55\n\n// find - מציאת הראשון שעומד בתנאי\nlet firstBig = numbers.find(n => n > 5);\nconsole.log(firstBig); // 6\n\n// שרשור מתודות\nlet result = numbers\n  .filter(n => n % 2 === 0)\n  .map(n => n * 10);\nconsole.log(result); // [20, 40, 60, 80, 100]`,
      }
    ],
    exercise: {
      title: 'תרגיל מערכים',
      description: 'יש לך מערך [10, 25, 8, 42, 15, 3, 37]. השתמש ב-filter כדי ליצור מערך חדש רק עם המספרים שגדולים מ-15, ואז הדפס את המערך החדש.',
      initialCode: `let numbers = [10, 25, 8, 42, 15, 3, 37];\n\n// סנן מספרים גדולים מ-15\n\n// הדפס את התוצאה\n`,
      hint: 'let big = numbers.filter(n => n > 15); console.log(big);',
      check: (output) => output.includes('25') && output.includes('42') && output.includes('37') && !output.includes('10') && !output.includes(' 8'),
      successMsg: 'מעולה! אתה שולט ב-filter! 🎉',
      failMsg: 'צריך לסנן רק מספרים גדולים מ-15: [25, 42, 37]'
    },
    quiz: {
      question: 'מה מחזיר [1,2,3].map(x => x * 3)?',
      options: ['[1,2,3]', '[3,6,9]', '9', '[1,6,9]'],
      correct: 1,
      explanation: 'map מפעיל את הפונקציה על כל איבר ויוצר מערך חדש: 1*3=3, 2*3=6, 3*3=9'
    }
  },
  {
    id: 'objects',
    number: 10,
    title: 'אובייקטים - Objects',
    subtitle: 'מבני נתונים מורכבים',
    explanation: `
      <p class="explanation">
        <strong>אובייקט (Object)</strong> הוא אוסף של זוגות מפתח-ערך (key-value pairs). בניגוד למערך שמשתמש באינדקס מספרי, אובייקט משתמש בשמות (מפתחות) כדי לגשת לנתונים.
      </p>
      <p class="explanation">
        אפשר לחשוב על אובייקט כמו תעודת זהות - יש שם, גיל, כתובת, ועוד. כל שדה הוא "מפתח" עם "ערך".
      </p>
      <div class="key-points">
        <h4>🔑 דברים חשובים על אובייקטים</h4>
        <ul>
          <li>גישה לערך: <strong>obj.key</strong> או <strong>obj["key"]</strong></li>
          <li><strong>Object.keys(obj)</strong> - מערך של כל המפתחות</li>
          <li><strong>Object.values(obj)</strong> - מערך של כל הערכים</li>
          <li><strong>Object.entries(obj)</strong> - מערך של זוגות [key, value]</li>
          <li>אפשר לשים פונקציות בתוך אובייקט (מתודות)</li>
          <li><strong>Destructuring</strong> - חילוץ ערכים בקלות</li>
        </ul>
      </div>
    `,
    examples: [
      {
        title: 'יצירה ושימוש באובייקטים',
        code: `// יצירת אובייקט\nlet student = {\n  name: "Eithan",\n  age: 15,\n  grades: [90, 85, 92],\n  isActive: true\n};\n\n// גישה לערכים\nconsole.log(student.name);    // "Eithan"\nconsole.log(student["age"]);  // 15\n\n// שינוי ערך\nstudent.age = 16;\n\n// הוספת שדה חדש\nstudent.school = "High School";\n\n// מחיקת שדה\ndelete student.isActive;\n\nconsole.log(Object.keys(student));\n// ["name", "age", "grades", "school"]`,
      },
      {
        title: 'Destructuring ומתודות',
        code: 'let person = {\n  name: "Dan",\n  age: 25,\n  greet() {\n    return `Hi, I\'m ${this.name}`;\n  }\n};\n\n// Destructuring - חילוץ ערכים\nlet { name, age } = person;\nconsole.log(name); // "Dan"\nconsole.log(age);  // 25\n\n// מתודה\nconsole.log(person.greet()); // "Hi, I\'m Dan"\n\n// Spread operator - העתקה + שינוי\nlet updated = { ...person, age: 26, city: "TLV" };\nconsole.log(updated);\n// { name: "Dan", age: 26, greet: f, city: "TLV" }',
      }
    ],
    exercise: {
      title: 'תרגיל אובייקטים',
      description: 'צור אובייקט book עם: title, author, pages ו-year. הדפס משפט עם Template Literal שכולל את כל הפרטים.',
      initialCode: `// צור אובייקט book\n\n\n// הדפס את הפרטים\n`,
      hint: 'let book = { title: "...", author: "...", pages: 200, year: 2024 }; console.log(book.title + " by " + book.author);',
      check: (output) => output.trim().length > 10,
      successMsg: 'יופי! יצרת אובייקט מושלם! 📖',
      failMsg: 'צריך ליצור אובייקט ולהדפיס את הפרטים שלו'
    },
    quiz: {
      question: 'איך ניגשים לערך של מפתח ששמו שמור במשתנה?',
      options: ['obj.key', 'obj[key]', 'obj->key', 'obj.get(key)'],
      correct: 1,
      explanation: 'כשהמפתח במשתנה, חייבים סוגריים מרובעים: let key = "name"; obj[key]'
    }
  },
  {
    id: 'dom',
    number: 11,
    title: 'DOM - עבודה עם הדף',
    subtitle: 'שינוי תוכן ועיצוב עם JavaScript',
    explanation: `
      <p class="explanation">
        <strong>DOM (Document Object Model)</strong> הוא הייצוג של דף ה-HTML כעץ של אובייקטים. JavaScript יכול לגשת לכל אלמנט בדף, לשנות אותו, למחוק אותו, או ליצור חדש.
      </p>
      <p class="explanation">
        זה מה שהופך אתרים לדינמיים ואינטראקטיביים!
      </p>
      <div class="key-points">
        <h4>🔑 מתודות חשובות של DOM</h4>
        <ul>
          <li><strong>document.getElementById("id")</strong> - מציאה לפי ID</li>
          <li><strong>document.querySelector("css")</strong> - מציאה לפי CSS selector</li>
          <li><strong>element.textContent</strong> - שינוי טקסט</li>
          <li><strong>element.innerHTML</strong> - שינוי HTML</li>
          <li><strong>element.style.property</strong> - שינוי עיצוב</li>
          <li><strong>element.classList.add/remove/toggle</strong> - ניהול classes</li>
          <li><strong>element.addEventListener("event", fn)</strong> - הוספת אירוע</li>
          <li><strong>document.createElement("tag")</strong> - יצירת אלמנט חדש</li>
        </ul>
      </div>
    `,
    examples: [
      {
        title: 'בחירה ושינוי אלמנטים',
        code: `// בחירת אלמנטים\nlet title = document.getElementById("myTitle");\nlet btn = document.querySelector(".my-btn");\nlet items = document.querySelectorAll("li");\n\n// שינוי תוכן\ntitle.textContent = "כותרת חדשה";\ntitle.innerHTML = "<em>כותרת</em> חדשה";\n\n// שינוי עיצוב\ntitle.style.color = "red";\ntitle.style.fontSize = "24px";\n\n// שינוי classes\ntitle.classList.add("active");\ntitle.classList.remove("hidden");\ntitle.classList.toggle("dark");`,
      },
      {
        title: 'אירועים ויצירת אלמנטים',
        code: `// הוספת אירוע לחיצה\nlet btn = document.querySelector("#myBtn");\n\nbtn.addEventListener("click", function() {\n  alert("!לחצת על הכפתור");\n});\n\n// יצירת אלמנט חדש\nlet newDiv = document.createElement("div");\nnewDiv.textContent = "אלמנט חדש!";\nnewDiv.classList.add("card");\ndocument.body.appendChild(newDiv);\n\n// אירועים נפוצים:\n// "click"     - לחיצה\n// "input"     - שינוי בשדה\n// "submit"    - שליחת טופס\n// "keydown"   - לחיצת מקש\n// "mouseover" - עכבר מעל`,
      }
    ],
    exercise: null,
    quiz: {
      question: 'מה ההבדל בין textContent ל-innerHTML?',
      options: [
        'אין הבדל',
        'textContent לטקסט בלבד, innerHTML גם ל-HTML',
        'innerHTML בטוח יותר',
        'textContent מהיר יותר ב-100x'
      ],
      correct: 1,
      explanation: 'textContent משנה רק טקסט (בטוח יותר), innerHTML מפרש גם תגיות HTML'
    }
  },
  {
    id: 'extras',
    number: 12,
    title: 'טיפים וטריקים',
    subtitle: 'דברים שימושיים שכדאי לדעת',
    explanation: `
      <p class="explanation">
        הנה כמה דברים שימושיים שכדאי להכיר כשכותבים JavaScript. אלה דפוסים נפוצים שתראה בהרבה קוד.
      </p>
      <div class="key-points">
        <h4>🔑 נושאים מתקדמים לעתיד</h4>
        <ul>
          <li><strong>Promises & async/await</strong> - עבודה אסינכרונית</li>
          <li><strong>Fetch API</strong> - שליחת בקשות לשרת</li>
          <li><strong>Classes</strong> - תכנות מונחה עצמים</li>
          <li><strong>Modules</strong> - חלוקת קוד לקבצים</li>
          <li><strong>Error Handling</strong> - טיפול בשגיאות</li>
        </ul>
      </div>
    `,
    examples: [
      {
        title: 'Destructuring, Spread & Rest',
        code: `// Array Destructuring\nlet [a, b, c] = [1, 2, 3];\nconsole.log(a, b, c); // 1 2 3\n\n// Swap variables\nlet x = 1, y = 2;\n[x, y] = [y, x];\nconsole.log(x, y); // 2 1\n\n// Spread - פריסה\nlet arr1 = [1, 2, 3];\nlet arr2 = [4, 5, 6];\nlet combined = [...arr1, ...arr2];\nconsole.log(combined); // [1,2,3,4,5,6]\n\n// Rest - איסוף\nfunction sum(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconsole.log(sum(1, 2, 3, 4)); // 10`,
      },
      {
        title: 'Optional Chaining & Nullish Coalescing',
        code: `// Optional Chaining - ?.  (אם לא קיים, מחזיר undefined)\nlet user = {\n  name: "Dan",\n  address: { city: "Tel Aviv" }\n};\n\nconsole.log(user.address?.city);    // "Tel Aviv"\nconsole.log(user.phone?.number);    // undefined (לא קורס!)\n\n// Nullish Coalescing - ??  (ערך ברירת מחדל)\nlet name = null;\nconsole.log(name ?? "Anonymous"); // "Anonymous"\n\nlet age = 0;\nconsole.log(age ?? 18);  // 0  (כי 0 הוא לא null/undefined)\nconsole.log(age || 18);  // 18 (כי 0 הוא falsy - || שונה!)`,
      }
    ],
    exercise: {
      title: 'תרגיל מסכם',
      description: 'כתוב פונקציה bשם countVowels שמקבלת מחרוזת ומחזירה כמה תנועות (a, e, i, o, u) יש בה. בדוק עם "javascript".',
      initialCode: `function countVowels(str) {\n  // כתוב את הקוד כאן\n}\n\nconsole.log(countVowels("javascript")); // 3`,
      hint: 'עבור על כל אות עם for...of ובדוק אם היא ברשימת התנועות "aeiou".includes(char)',
      check: (output) => output.trim() === '3',
      successMsg: 'פנטסטי! סיימת את כל השיעורים! 🏆🎉',
      failMsg: 'ב-"javascript" יש 3 תנועות: a, a, i'
    },
    quiz: {
      question: 'מה מחזיר [1,2,3].reduce((sum, n) => sum + n, 0)?',
      options: ['[1,2,3]', '0', '6', 'undefined'],
      correct: 2,
      explanation: 'reduce מצטבר: 0+1=1, 1+2=3, 3+3=6'
    }
  },

  // ===== PRACTICE EXERCISES =====
  {
    id: 'practice1',
    number: 13,
    title: 'תרגילי חזרה - חלק א',
    subtitle: 'משתנים, סוגי נתונים ואופרטורים',
    explanation: `
      <p class="explanation">
        הגיע הזמן לתרגל! הנה סדרת תרגילים שמכסים את מה שלמדנו עד כה. נסה לפתור כל אחד בעצמך לפני שאתה מציץ ברמז.
      </p>
      <div class="key-points">
        <h4>🔑 טיפים לתרגול</h4>
        <ul>
          <li>נסה לפתור לבד לפני שמציצים ברמז</li>
          <li>אם נתקעת, חזור לשיעור הרלוונטי</li>
          <li>אין בעיה לטעות - ככה לומדים!</li>
        </ul>
      </div>
    `,
    examples: [],
    exercise: {
      title: 'תרגיל 1: המרת טמפרטורה',
      description: 'כתוב קוד שממיר 100 מעלות פרנהייט לצלזיוס. הנוסחה: C = (F - 32) * 5/9. הדפס את התוצאה מעוגלת ל-2 ספרות אחרי הנקודה.',
      initialCode: 'let fahrenheit = 100;\n\n// המר לצלזיוס והדפס\n',
      hint: 'let celsius = (fahrenheit - 32) * 5/9; console.log(celsius.toFixed(2));',
      check: (output) => output.trim() === '37.78',
      successMsg: 'מצוין! 100°F = 37.78°C 🌡️',
      failMsg: 'התשובה צריכה להיות 37.78'
    },
    quiz: {
      question: 'מה מחזיר (3.14159).toFixed(2)?',
      options: ['3.14', '"3.14"', '3.1', '3.14159'],
      correct: 1,
      explanation: 'toFixed(2) מעגל ל-2 ספרות ומחזיר מחרוזת: "3.14"'
    }
  },
  {
    id: 'practice2',
    number: 14,
    title: 'תרגילי חזרה - חלק ב',
    subtitle: 'מחרוזות ותנאים',
    explanation: `
      <p class="explanation">
        עוד תרגילים! הפעם נתמקד במחרוזות ותנאים.
      </p>
    `,
    examples: [],
    exercise: {
      title: 'תרגיל 2: בדיקת סיסמה',
      description: 'כתוב קוד שבודק את הסיסמה password. אם היא יותר מ-8 תווים ומכילה לפחות מספר אחד - הדפס "strong". אם היא יותר מ-8 תווים בלי מספר - הדפס "medium". אחרת - הדפס "weak".',
      initialCode: 'let password = "hello123world";\n\n// בדוק את חוזק הסיסמה\n',
      hint: 'בדוק password.length > 8 ו- /\\d/.test(password) כדי לבדוק אם יש מספר',
      check: (output) => output.trim().toLowerCase() === 'strong',
      successMsg: 'נכון! הסיסמה חזקה - ארוכה ומכילה מספרים! 🔒',
      failMsg: 'הסיסמה "hello123world" ארוכה מ-8 תווים ומכילה מספרים - צריך להדפיס "strong"'
    },
    quiz: {
      question: 'מה מחזיר /\\d/.test("abc123")?',
      options: ['true', 'false', '"123"', 'undefined'],
      correct: 0,
      explanation: '\\d בודק אם יש לפחות ספרה אחת. יש 1,2,3 - אז true'
    }
  },
  {
    id: 'practice3',
    number: 15,
    title: 'תרגילי חזרה - חלק ג',
    subtitle: 'לולאות ופונקציות',
    explanation: `
      <p class="explanation">
        תרגילים על לולאות ופונקציות - שני הכלים החזקים ביותר שלך!
      </p>
    `,
    examples: [],
    exercise: {
      title: 'תרגיל 3: FizzBuzz',
      description: 'כתוב לולאה מ-1 עד 15. אם המספר מתחלק ב-3 הדפס "Fizz", אם ב-5 הדפס "Buzz", אם בשניהם הדפס "FizzBuzz", אחרת הדפס את המספר.',
      initialCode: '// FizzBuzz מ-1 עד 15\nfor (let i = 1; i <= 15; i++) {\n  // כתוב את הלוגיקה כאן\n}\n',
      hint: 'תתחיל בבדיקת i % 15 === 0 (מתחלק בשניהם), אחר כך i % 3, אחר כך i % 5',
      check: (output) => {
        const lines = output.trim().split('\n').map(l => l.trim());
        return lines[0] === '1' && lines[2] === 'Fizz' && lines[4] === 'Buzz' && lines[14] === 'FizzBuzz';
      },
      successMsg: 'FizzBuzz מושלם! זה תרגיל קלאסי בראיונות עבודה! 🎯',
      failMsg: 'בדוק: 3→Fizz, 5→Buzz, 15→FizzBuzz, שאר→מספר'
    },
    quiz: {
      question: 'מה מחזיר 15 % 3?',
      options: ['5', '0', '3', '15'],
      correct: 1,
      explanation: '15 מתחלק ב-3 ללא שארית, אז 15 % 3 = 0'
    }
  },
  {
    id: 'practice4',
    number: 16,
    title: 'תרגילי חזרה - חלק ד',
    subtitle: 'מערכים ואובייקטים',
    explanation: `
      <p class="explanation">
        תרגילים שמשלבים מערכים, אובייקטים ופונקציות ביחד.
      </p>
    `,
    examples: [],
    exercise: {
      title: 'תרגיל 4: ניהול ציונים',
      description: 'יש לך מערך של תלמידים (אובייקטים). מצא את התלמיד עם הציון הכי גבוה והדפס את השם והציון שלו בפורמט: "name: grade"',
      initialCode: 'let students = [\n  { name: "Dan", grade: 85 },\n  { name: "Noa", grade: 92 },\n  { name: "Yael", grade: 78 },\n  { name: "Omer", grade: 95 },\n  { name: "Maya", grade: 88 }\n];\n\n// מצא את התלמיד עם הציון הגבוה ביותר\n',
      hint: 'השתמש ב-reduce או ב-sort כדי למצוא את המקסימום. לדוגמה: students.reduce((best, s) => s.grade > best.grade ? s : best)',
      check: (output) => output.trim() === 'Omer: 95',
      successMsg: 'מעולה! מצאת את התלמיד המצטיין! 🏆',
      failMsg: 'צריך להדפיס "Omer: 95" - התלמיד עם הציון הכי גבוה'
    },
    quiz: {
      question: 'מה מחזיר [{a:1},{a:2}].find(x => x.a > 1)?',
      options: ['{a:2}', '2', 'true', '[{a:2}]'],
      correct: 0,
      explanation: 'find מחזיר את האובייקט הראשון שעומד בתנאי: {a:2}'
    }
  },
  {
    id: 'practice5',
    number: 17,
    title: 'תרגילי חזרה - חלק ה',
    subtitle: 'תרגילים משולבים',
    explanation: `
      <p class="explanation">
        תרגילים שדורשים חשיבה ושילוב של כמה נושאים ביחד.
      </p>
    `,
    examples: [],
    exercise: {
      title: 'תרגיל 5: ספירת מילים',
      description: 'כתוב פונקציה wordCount שמקבלת משפט ומחזירה אובייקט שסופר כמה פעמים כל מילה מופיעה. בדוק עם "the cat and the dog and the fish".',
      initialCode: 'function wordCount(sentence) {\n  // כתוב את הקוד כאן\n}\n\nlet result = wordCount("the cat and the dog and the fish");\nconsole.log(JSON.stringify(result));\n',
      hint: 'פצל את המשפט עם split(" "), עבור עם forEach, ושמור ספירה באובייקט: obj[word] = (obj[word] || 0) + 1',
      check: (output) => {
        try {
          const obj = JSON.parse(output.trim());
          return obj.the === 3 && obj.and === 2 && obj.cat === 1;
        } catch(e) { return false; }
      },
      successMsg: 'מדהים! בנית word counter! 📊',
      failMsg: 'צריך להחזיר: {"the":3,"cat":1,"and":2,"dog":1,"fish":1}'
    },
    quiz: {
      question: 'מה מחזיר "a b c".split(" ").length?',
      options: ['3', '"a b c"', '5', '1'],
      correct: 0,
      explanation: 'split(" ") מפצל ל-["a","b","c"] - מערך באורך 3'
    }
  },

  // ===== BIG PROJECTS =====
  {
    id: 'project1',
    number: 18,
    title: 'פרויקט: מחשבון מתקדם',
    subtitle: '🏗️ פרויקט גדול - 60+ שורות',
    explanation: `
      <p class="explanation">
        הגיע הזמן לפרויקט אמיתי! בפרויקט הזה תבנה <strong>מחשבון מתקדם</strong> שמקבל מערך של פעולות חשבוניות (כמחרוזות) ומבצע אותן אחת אחרי השנייה.
      </p>
      <div class="key-points">
        <h4>🔑 דרישות הפרויקט</h4>
        <ul>
          <li>צור אובייקט Calculator עם מתודות: add, subtract, multiply, divide</li>
          <li>הוסף מתודה getHistory שמחזירה את היסטוריית החישובים</li>
          <li>הוסף מתודה undo שמבטלת את הפעולה האחרונה</li>
          <li>הוסף מתודה reset שמאפסת הכל</li>
          <li>טפל בחלוקה באפס (הדפס שגיאה)</li>
          <li>הדפס את התוצאה הסופית ואת ההיסטוריה</li>
        </ul>
      </div>
      <p class="explanation">
        <strong>הפלט הצפוי בסוף:</strong><br>
        Result: 13<br>
        History: 5 items<br>
        After undo: 15
      </p>
    `,
    examples: [
      {
        title: 'דוגמה למבנה הפתרון',
        code: '// מבנה מומלץ:\n// 1. צור אובייקט calculator עם:\n//    - value (ערך נוכחי)\n//    - history (מערך של פעולות)\n//\n// 2. מתודות:\n//    - add(n)      → מוסיף n לערך\n//    - subtract(n) → מחסיר n\n//    - multiply(n) → מכפיל ב-n\n//    - divide(n)   → מחלק ב-n (בדוק 0!)\n//    - getHistory() → מחזיר את ההיסטוריה\n//    - undo()      → מבטל פעולה אחרונה\n//    - reset()     → מאפס הכל\n//\n// 3. שרשור:\n//    calc.add(10).subtract(3).multiply(2)...',
      }
    ],
    exercise: {
      title: 'פרויקט: מחשבון מתקדם',
      description: 'בנה מחשבון שתומך בשרשור פעולות (method chaining), היסטוריה, undo ו-reset. עקוב אחרי הדרישות למעלה.',
      initialCode: 'function createCalculator() {\n  return {\n    value: 0,\n    history: [],\n\n    add(n) {\n      // שמור בהיסטוריה את הערך הישן\n      // עדכן את value\n      // החזר this לשרשור\n    },\n\n    subtract(n) {\n      // דומה ל-add\n    },\n\n    multiply(n) {\n      // דומה ל-add\n    },\n\n    divide(n) {\n      // בדוק חלוקה באפס!\n    },\n\n    getHistory() {\n      // החזר את אורך ההיסטוריה\n    },\n\n    undo() {\n      // שחזר את הערך האחרון מההיסטוריה\n      // החזר this\n    },\n\n    reset() {\n      // אפס value ו-history\n      // החזר this\n    }\n  };\n}\n\n// בדיקות:\nlet calc = createCalculator();\ncalc.add(10).add(5).subtract(3).multiply(2).divide(1);\nconsole.log("Result: " + calc.value);\nconsole.log("History: " + calc.getHistory() + " items");\ncalc.undo();\nconsole.log("After undo: " + calc.value);\n',
      hint: 'בכל מתודה: this.history.push(this.value) לשמור, אז this.value += n (או כפל/חילוק), ו-return this. ב-undo: this.value = this.history.pop(). ב-divide תבדוק if (n === 0)',
      check: (output) => {
        const lines = output.trim().split('\n');
        return lines[0] === 'Result: 24' && lines[1] === 'History: 5 items' && lines[2] === 'After undo: 24';
      },
      successMsg: 'וואו! בנית מחשבון מתקדם עם method chaining! אתה מתכנת אמיתי! 🏆',
      failMsg: 'בדוק: 0+10=10, +5=15, -3=12, *2=24, /1=24. אחרי undo צריך לחזור ל-24 (undo את /1)'
    },
    quiz: {
      question: 'למה return this חשוב במתודות?',
      options: [
        'זה לא חשוב',
        'זה מאפשר method chaining - שרשור פעולות',
        'זה מונע שגיאות',
        'זה מאיץ את הקוד'
      ],
      correct: 1,
      explanation: 'return this מחזיר את האובייקט עצמו, מה שמאפשר לשרשר: calc.add(5).subtract(3)'
    }
  },
  {
    id: 'project2',
    number: 19,
    title: 'פרויקט: מערכת ניהול משימות',
    subtitle: '🏗️ פרויקט גדול - 60+ שורות',
    explanation: `
      <p class="explanation">
        בפרויקט הזה תבנה <strong>מערכת ניהול משימות (Todo System)</strong> מלאה עם יצירה, מחיקה, סינון, חיפוש וסטטיסטיקות.
      </p>
      <div class="key-points">
        <h4>🔑 דרישות הפרויקט</h4>
        <ul>
          <li>הוספת משימה עם כותרת, עדיפות (low/medium/high) וסטטוס</li>
          <li>סימון משימה כ-done</li>
          <li>מחיקת משימה לפי ID</li>
          <li>סינון לפי עדיפות או סטטוס</li>
          <li>חיפוש לפי טקסט בכותרת</li>
          <li>סטטיסטיקות: כמה משימות סה"כ, כמה done, כמה pending</li>
        </ul>
      </div>
      <p class="explanation">
        <strong>הפלט הצפוי:</strong><br>
        Total: 4, Done: 1, Pending: 3<br>
        High priority: 2<br>
        Search "learn": 1
      </p>
    `,
    examples: [
      {
        title: 'מבנה מומלץ',
        code: '// TodoManager:\n// - tasks = []  (מערך של משימות)\n// - nextId = 1  (מונה ID)\n//\n// כל משימה:\n// { id, title, priority, done, createdAt }\n//\n// מתודות:\n// - addTask(title, priority)\n// - completeTask(id)\n// - deleteTask(id)\n// - filterByPriority(priority)\n// - filterByStatus(done)\n// - search(text)\n// - getStats()',
      }
    ],
    exercise: {
      title: 'פרויקט: מערכת Todo',
      description: 'בנה מערכת ניהול משימות עם כל הפיצ\'רים שמתוארים למעלה.',
      initialCode: 'function createTodoManager() {\n  return {\n    tasks: [],\n    nextId: 1,\n\n    addTask(title, priority) {\n      // צור אובייקט משימה עם id, title, priority, done: false\n      // דחוף למערך tasks\n      // הגדל nextId\n      // החזר this\n    },\n\n    completeTask(id) {\n      // מצא את המשימה לפי id ושנה done ל-true\n      // החזר this\n    },\n\n    deleteTask(id) {\n      // סנן החוצה את המשימה עם ה-id הזה\n      // החזר this\n    },\n\n    filterByPriority(priority) {\n      // החזר מערך של משימות עם העדיפות הזו\n    },\n\n    filterByStatus(done) {\n      // החזר מערך של משימות לפי סטטוס\n    },\n\n    search(text) {\n      // החזר משימות שהכותרת מכילה את הטקסט\n    },\n\n    getStats() {\n      // החזר אובייקט עם total, done, pending\n    }\n  };\n}\n\n// בדיקות:\nlet todo = createTodoManager();\ntodo.addTask("Buy groceries", "low")\n    .addTask("Learn JavaScript", "high")\n    .addTask("Fix bug", "high")\n    .addTask("Read book", "medium");\n\ntodo.completeTask(1);\n\nlet stats = todo.getStats();\nconsole.log(`Total: ${stats.total}, Done: ${stats.done}, Pending: ${stats.pending}`);\nconsole.log("High priority: " + todo.filterByPriority("high").length);\nconsole.log("Search \\"learn\\": " + todo.search("Learn").length);\n',
      hint: 'addTask: this.tasks.push({id: this.nextId++, title, priority, done: false}). completeTask: this.tasks.find(t => t.id === id).done = true. getStats: {total: this.tasks.length, done: this.tasks.filter(t=>t.done).length, pending: ...}',
      check: (output) => {
        const lines = output.trim().split('\n');
        return lines[0] === 'Total: 4, Done: 1, Pending: 3' && lines[1] === 'High priority: 2' && lines[2].includes('1');
      },
      successMsg: 'פנטסטי! בנית מערכת Todo מלאה! אפשר להוסיף לזה UI ויש לך אפליקציה אמיתית! 🚀',
      failMsg: 'בדוק: 4 משימות, 1 done (הראשונה), 3 pending, 2 high priority, חיפוש "Learn" מוצא 1'
    },
    quiz: {
      question: 'מה ההבדל בין find ל-filter?',
      options: [
        'אין הבדל',
        'find מחזיר את הראשון, filter מחזיר מערך של כולם',
        'filter מהיר יותר',
        'find עובד רק על מספרים'
      ],
      correct: 1,
      explanation: 'find מחזיר את האלמנט הראשון שעונה על התנאי, filter מחזיר מערך של כל האלמנטים'
    }
  },
  {
    id: 'project3',
    number: 20,
    title: 'פרויקט: מנתח טקסט',
    subtitle: '🏗️ פרויקט גדול - 60+ שורות',
    explanation: `
      <p class="explanation">
        בפרויקט הזה תבנה <strong>מנתח טקסט (Text Analyzer)</strong> שמקבל טקסט ומחלץ ממנו מידע מפורט: מילים, משפטים, תווים, תדירות מילים, המילה הארוכה ביותר, ועוד.
      </p>
      <div class="key-points">
        <h4>🔑 דרישות הפרויקט</h4>
        <ul>
          <li>ספירת מילים, משפטים ותווים (בלי רווחים)</li>
          <li>מציאת המילה הארוכה ביותר</li>
          <li>ממוצע אורך מילה</li>
          <li>5 המילים הנפוצות ביותר (בסדר יורד)</li>
          <li>האם הטקסט מכיל מספרים</li>
          <li>הפיכת טקסט ל-Title Case (אות ראשונה גדולה בכל מילה)</li>
        </ul>
      </div>
      <p class="explanation">
        <strong>הפלט הצפוי:</strong><br>
        Words: 14<br>
        Sentences: 3<br>
        Chars: 63<br>
        Longest: JavaScript<br>
        Avg length: 4.50<br>
        Top words: the(3) is(2) a(2) javascript(1) great(1)<br>
        Has numbers: false<br>
        Title: The Quick Brown Fox. JavaScript Is Great. It Is A Fun Language.
      </p>
    `,
    examples: [
      {
        title: 'מבנה מומלץ',
        code: '// TextAnalyzer - פונקציה שמחזירה אובייקט עם מתודות:\n//\n// analyze(text) - מפעיל את כל הניתוחים:\n//   wordCount()      - כמות מילים\n//   sentenceCount()  - כמות משפטים (לפי . ! ?)\n//   charCount()      - תווים בלי רווחים\n//   longestWord()    - המילה הארוכה ביותר\n//   avgWordLength()  - ממוצע אורך מילה\n//   topWords(n)      - n מילים נפוצות\n//   hasNumbers()     - יש מספרים?\n//   toTitleCase()    - Title Case',
      }
    ],
    exercise: {
      title: 'פרויקט: מנתח טקסט',
      description: 'בנה מנתח טקסט מלא עם כל הפיצ\'רים המתוארים למעלה.',
      initialCode: 'function createTextAnalyzer() {\n  return {\n    text: "",\n    words: [],\n\n    analyze(text) {\n      this.text = text.trim();\n      this.words = this.text.split(/\\s+/);\n      return this;\n    },\n\n    wordCount() {\n      // החזר כמות מילים\n    },\n\n    sentenceCount() {\n      // ספור נקודות, סימני קריאה ושאלה\n    },\n\n    charCount() {\n      // ספור תווים בלי רווחים\n    },\n\n    longestWord() {\n      // מצא את המילה הארוכה ביותר\n      // נקה סימני פיסוק מהמילה\n    },\n\n    avgWordLength() {\n      // ממוצע אורך מילים (נקי מסימני פיסוק)\n    },\n\n    topWords(n) {\n      // החזר n מילים נפוצות כמערך של {word, count}\n      // המר הכל ל-lowercase\n    },\n\n    hasNumbers() {\n      // בדוק אם יש מספרים בטקסט\n    },\n\n    toTitleCase() {\n      // אות ראשונה גדולה בכל מילה\n    }\n  };\n}\n\n// בדיקות:\nlet analyzer = createTextAnalyzer();\nanalyzer.analyze("the quick brown fox. JavaScript is great. It is a fun language the the.");\n\nconsole.log("Words: " + analyzer.wordCount());\nconsole.log("Sentences: " + analyzer.sentenceCount());\nconsole.log("Chars: " + analyzer.charCount());\nconsole.log("Longest: " + analyzer.longestWord());\nconsole.log("Avg length: " + analyzer.avgWordLength().toFixed(2));\nconsole.log("Top words: " + analyzer.topWords(5).map(w => w.word + "(" + w.count + ")").join(" "));\nconsole.log("Has numbers: " + analyzer.hasNumbers());\nconsole.log("Title: " + analyzer.toTitleCase());\n',
      hint: 'wordCount: this.words.length. sentenceCount: this.text.split(/[.!?]+/).filter(s=>s.trim()).length. longestWord: נקה מילים עם .replace(/[^a-zA-Z]/g,"") ומצא עם reduce. topWords: בנה אובייקט ספירה, המר למערך עם Object.entries, מיין וחתוך.',
      check: (output) => {
        const lines = output.trim().split('\n');
        return lines[0] === 'Words: 14' && lines[1] === 'Sentences: 3' && lines[3] === 'Longest: JavaScript';
      },
      successMsg: 'אלוף! בנית מנתח טקסט מקצועי! אתה מוכן לפרויקטים אמיתיים! 🎓🏆',
      failMsg: 'בדוק: 14 מילים, 3 משפטים, המילה הארוכה ביותר היא JavaScript'
    },
    quiz: {
      question: 'מה עושה /[.!?]+/ ב-split?',
      options: [
        'מחפש בדיוק את התווים .!?',
        'מפצל לפי כל רצף של . או ! או ?',
        'מחליף תווים',
        'בודק אם יש סימני פיסוק'
      ],
      correct: 1,
      explanation: '[.!?]+ זה regex שתופס רצף אחד או יותר של נקודה, קריאה, או שאלה'
    }
  }
];

// ===== APP STATE =====
let completedLessons = JSON.parse(localStorage.getItem('jslearn_completed') || '[]');

// ===== RENDER =====
function renderLessons() {
  const container = document.getElementById('lessons-container');
  container.innerHTML = '';

  lessons.forEach((lesson, idx) => {
    const isCompleted = completedLessons.includes(lesson.id);
    const div = document.createElement('div');
    div.className = `lesson ${idx === 0 ? 'open' : ''}`;
    div.id = `lesson-${lesson.id}`;
    div.setAttribute('data-id', lesson.id);

    div.innerHTML = `
      <div class="lesson-header" onclick="toggleLesson('${lesson.id}')">
        <div class="lesson-number" style="${isCompleted ? 'background: linear-gradient(135deg, #4caf50, #00d4aa)' : ''}">${isCompleted ? '✓' : lesson.number}</div>
        <div class="lesson-title">
          <h3>${lesson.title}</h3>
          <span>${lesson.subtitle}</span>
        </div>
        <div class="lesson-toggle">▼</div>
      </div>
      <div class="lesson-body">
        ${lesson.explanation}

        ${lesson.examples.map((ex, i) => `
          <div class="code-example">
            <div class="code-header">
              <span>${ex.title}</span>
              <div class="code-dots"><span></span><span></span><span></span></div>
            </div>
            <div class="code-block">
              <pre>${highlightCode(ex.code)}</pre>
            </div>
          </div>
        `).join('')}

        ${lesson.exercise ? `
          <div class="exercise">
            <div class="exercise-header">
              <span class="exercise-badge">💻 תרגיל</span>
            </div>
            <h4>${lesson.exercise.title}</h4>
            <p>${lesson.exercise.description}</p>

            <div class="interactive-editor">
              <div class="editor-header">
                <div class="editor-title">📝 עורך קוד</div>
                <div class="editor-actions">
                  <button class="reset-btn" onclick="resetExercise('${lesson.id}')">🔄 איפוס</button>
                  <button class="run-btn" onclick="runExercise('${lesson.id}')">▶ הרץ</button>
                </div>
              </div>
              <textarea class="code-textarea" id="editor-${lesson.id}" spellcheck="false"
                onkeydown="handleTab(event)">${lesson.exercise.initialCode}</textarea>
              <div class="output-area">
                <div class="output-label">// פלט</div>
                <div class="output-content" id="output-${lesson.id}"></div>
              </div>
            </div>

            <button class="hint-btn" onclick="toggleHint('${lesson.id}')">💡 רמז</button>
            <div class="hint-content" id="hint-${lesson.id}">${lesson.exercise.hint}</div>

            <button class="check-btn" onclick="checkExercise('${lesson.id}')">✅ בדוק תשובה</button>
            <div class="exercise-result" id="result-${lesson.id}"></div>
          </div>
        ` : ''}

        ${lesson.quiz ? `
          <div class="quiz" id="quiz-${lesson.id}">
            <h4>🧠 בוחן קצר: ${lesson.quiz.question}</h4>
            <div class="quiz-options">
              ${lesson.quiz.options.map((opt, i) => `
                <div class="quiz-option" onclick="answerQuiz('${lesson.id}', ${i})" data-index="${i}">
                  <div class="quiz-radio"></div>
                  <span>${opt}</span>
                </div>
              `).join('')}
            </div>
            <div class="quiz-feedback" id="quiz-feedback-${lesson.id}"></div>
          </div>
        ` : ''}
      </div>
    `;

    container.appendChild(div);
  });

  renderSidebar();
  updateProgress();
  observeLessons();
}

function renderSidebar() {
  const sidebar = document.getElementById('sidebar-list');
  sidebar.innerHTML = lessons.map(l => `
    <li><a href="#lesson-${l.id}" onclick="toggleLesson('${l.id}', true)">${l.number}. ${l.title.split(' - ')[0]}</a></li>
  `).join('');
}

// ===== SYNTAX HIGHLIGHTING =====
function highlightCode(code) {
  const escaped = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const lines = escaped.split('\n');
  return lines.map(line => {
    if (line.trimStart().startsWith('//')) {
      return '<span class="comment">' + line + '</span>';
    }
    return line
      .replace(/\b(let|const|var|function|return|if|else|for|while|do|switch|case|break|continue|new|typeof|delete|in|of|class|extends|import|export|default|async|await|try|catch|throw|finally)\b/g, '⟨kw⟩$1⟨/kw⟩')
      .replace(/\b(true|false|null|undefined|NaN|Infinity)\b/g, '⟨bl⟩$1⟨/bl⟩')
      .replace(/\b(console|document|window|Math|JSON|Array|Object|String|Number)\b/g, '⟨bi⟩$1⟨/bi⟩')
      .replace(/\.(log|getElementById|querySelector|querySelectorAll|addEventListener|createElement|appendChild|textContent|innerHTML|includes|indexOf|map|filter|reduce|find|forEach|push|pop|shift|unshift|slice|split|join|replace|trim|toUpperCase|toLowerCase|startsWith|endsWith|repeat|keys|values|entries|stringify|parse|floor|ceil|random|round|abs|pow|sqrt|max|min|length|style|classList|add|remove|toggle)\b/g, '.⟨fn⟩$1⟨/fn⟩')
      .replace(/(["'`])(?:(?!\1|\\).|\\.)*?\1/g, '⟨st⟩$&⟨/st⟩')
      .replace(/\b(\d+\.?\d*)\b/g, '⟨nm⟩$1⟨/nm⟩')
      .replace(/⟨kw⟩/g, '<span class="keyword">').replace(/⟨\/kw⟩/g, '</span>')
      .replace(/⟨bl⟩/g, '<span class="boolean">').replace(/⟨\/bl⟩/g, '</span>')
      .replace(/⟨bi⟩/g, '<span class="builtin">').replace(/⟨\/bi⟩/g, '</span>')
      .replace(/⟨fn⟩/g, '<span class="function">').replace(/⟨\/fn⟩/g, '</span>')
      .replace(/⟨st⟩/g, '<span class="string">').replace(/⟨\/st⟩/g, '</span>')
      .replace(/⟨nm⟩/g, '<span class="number">').replace(/⟨\/nm⟩/g, '</span>');
  }).join('\n');
}

// ===== INTERACTIONS =====
function toggleLesson(id, scrollTo = false) {
  const el = document.getElementById(`lesson-${id}`);
  const wasOpen = el.classList.contains('open');

  if (scrollTo && !wasOpen) {
    el.classList.add('open');
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  el.classList.toggle('open');
}

function handleTab(e) {
  if (e.key === 'Tab') {
    e.preventDefault();
    const textarea = e.target;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    textarea.value = textarea.value.substring(0, start) + '  ' + textarea.value.substring(end);
    textarea.selectionStart = textarea.selectionEnd = start + 2;
  }
}

function runCode(code) {
  let output = [];
  const originalLog = console.log;
  console.log = (...args) => {
    output.push(args.map(a => {
      if (typeof a === 'object') return JSON.stringify(a);
      return String(a);
    }).join(' '));
  };

  try {
    const fn = new Function(code);
    fn();
  } catch (err) {
    output.push(`❌ Error: ${err.message}`);
    console.log = originalLog;
    return { output: output.join('\n'), error: true };
  }

  console.log = originalLog;
  return { output: output.join('\n'), error: false };
}

function runExercise(lessonId) {
  const editor = document.getElementById(`editor-${lessonId}`);
  const outputEl = document.getElementById(`output-${lessonId}`);
  const code = editor.value;

  const result = runCode(code);
  outputEl.textContent = result.output || '(אין פלט)';
  outputEl.className = 'output-content' + (result.error ? ' error' : '');
}

function resetExercise(lessonId) {
  const lesson = lessons.find(l => l.id === lessonId);
  const editor = document.getElementById(`editor-${lessonId}`);
  const outputEl = document.getElementById(`output-${lessonId}`);
  const resultEl = document.getElementById(`result-${lessonId}`);

  editor.value = lesson.exercise.initialCode;
  outputEl.textContent = '';
  resultEl.style.display = 'none';
}

function checkExercise(lessonId) {
  const lesson = lessons.find(l => l.id === lessonId);
  const editor = document.getElementById(`editor-${lessonId}`);
  const outputEl = document.getElementById(`output-${lessonId}`);
  const resultEl = document.getElementById(`result-${lessonId}`);

  const code = editor.value;
  const result = runCode(code);
  outputEl.textContent = result.output || '(אין פלט)';
  outputEl.className = 'output-content' + (result.error ? ' error' : '');

  const passed = !result.error && lesson.exercise.check(result.output);
  resultEl.textContent = passed ? lesson.exercise.successMsg : lesson.exercise.failMsg;
  resultEl.className = 'exercise-result ' + (passed ? 'success' : 'fail');
  resultEl.style.display = 'block';

  if (passed && !completedLessons.includes(lessonId)) {
    completedLessons.push(lessonId);
    localStorage.setItem('jslearn_completed', JSON.stringify(completedLessons));
    updateProgress();

    const numEl = document.querySelector(`#lesson-${lessonId} .lesson-number`);
    numEl.textContent = '✓';
    numEl.style.background = 'linear-gradient(135deg, #4caf50, #00d4aa)';
  }
}

function toggleHint(lessonId) {
  const hint = document.getElementById(`hint-${lessonId}`);
  hint.classList.toggle('show');
}

function answerQuiz(lessonId, selectedIdx) {
  const lesson = lessons.find(l => l.id === lessonId);
  const quiz = document.getElementById(`quiz-${lessonId}`);
  const options = quiz.querySelectorAll('.quiz-option');
  const feedback = document.getElementById(`quiz-feedback-${lessonId}`);

  options.forEach((opt, i) => {
    opt.classList.remove('selected', 'correct', 'wrong');
    opt.style.pointerEvents = 'none';

    if (i === lesson.quiz.correct) {
      opt.classList.add('correct');
    } else if (i === selectedIdx && i !== lesson.quiz.correct) {
      opt.classList.add('wrong');
    }
  });

  const isCorrect = selectedIdx === lesson.quiz.correct;
  feedback.style.display = 'block';
  feedback.style.background = isCorrect ? 'rgba(76,175,80,0.12)' : 'rgba(244,67,54,0.12)';
  feedback.style.color = isCorrect ? '#4caf50' : '#f44336';
  feedback.style.padding = '10px 16px';
  feedback.style.borderRadius = '8px';
  feedback.textContent = (isCorrect ? '✅ נכון! ' : '❌ לא נכון. ') + lesson.quiz.explanation;

  setTimeout(() => {
    options.forEach(opt => opt.style.pointerEvents = 'auto');
  }, 2000);
}

// ===== PROGRESS =====
function updateProgress() {
  const total = lessons.filter(l => l.exercise).length;
  const done = completedLessons.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const circle = document.querySelector('.circle-fill');
  if (circle) {
    const circumference = 163;
    circle.style.strokeDashoffset = circumference - (circumference * pct / 100);
  }

  const textEl = document.querySelector('.completion-text');
  if (textEl) textEl.textContent = pct + '%';

  const infoEl = document.querySelector('.completion-info p');
  if (infoEl) infoEl.textContent = `השלמת ${done} מתוך ${total} תרגילים`;

  const progressBar = document.querySelector('.progress-bar');
  if (progressBar) progressBar.style.width = pct + '%';
}

// ===== SCROLL EFFECTS =====
function observeLessons() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.lesson').forEach(el => observer.observe(el));
}

// Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// Mobile menu
function toggleMobileMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// Particles
function createParticles() {
  const container = document.querySelector('.particles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    particle.style.width = (Math.random() * 4 + 2) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderLessons();
  createParticles();
});
