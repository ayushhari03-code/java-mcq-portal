# Java ICSE & Kerala Syllabus — NTA CBT Mock Exam Portal

An NTA-style (Computer Based Test) timed MCQ examination portal for **ICSE Computer Applications (Java)** and **Kerala SCERT Computer Science (Java)**, built with pure static HTML, CSS, and JavaScript for instant hosting on **GitHub Pages**.

## Features
- **Authentic NTA CBT Interface**:
  - General Instructions screen with official color-coded Question Palette legend
  - Live Question Palette (`Not Visited`, `Not Answered`, `Answered`, `Marked for Review`, `Answered & Marked for Review`)
  - `Save & Next`, `Clear Response`, `Save & Mark for Review`, `Mark for Review & Next`, and Section Tabs
  - Question Paper & Instructions modals during the test
- **Timed Examination Modes**:
  - **Overall Exam Timer** (NTA standard auto-submit on expiry)
  - **Per-Question Timed Mode** (countdown per question with automatic advance on timeout)
  - Per-question time tracking shown in the final review
- **50 Syllabus-Aligned Java MCQs**:
  - **ICSE**: OOP Principles, Data Types & Casting, Operators, Loops & `switch-case`, `Math` & Wrapper Classes, `String` Handling, 1D/2D Arrays, Methods & Constructors
  - **Kerala SCERT**: JVM/JDK/JRE & Bytecode, `Scanner` & Packages, Inheritance & Polymorphism, Access Specifiers, Interfaces & Abstract Classes, Exception Handling
- **Scorecard & Review**:
  - Board (`+1 / 0`) or NTA (`+4 / -1`) marking scheme
  - Topic-wise performance breakdown and filterable question-by-question explanations

## How to Host on GitHub Pages
1. Create a new repository on GitHub (e.g., `java-nta-mcq-portal`).
2. Push all files (`index.html`, `styles.css`, `questions.js`, `app.js`, `README.md`) to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Add NTA-style Java ICSE & Kerala MCQ portal"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
5. Your portal will be live at `https://<your-username>.github.io/<your-repo>/`.
