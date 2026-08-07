export const modulesData = [
  /* ============================================================ 00 ROADMAP ============================================================ */
  {
    id: 'roadmap',
    num: '00',
    title: 'Digital Nurture 5.0 — Process Map',
    short: 'DN 5.0 Roadmap',
    tagline: 'What the program looks like end to end, confirmed against two real Java FSE / Java-React technical interviews conducted in the first week of August 2026.',
    isRoadmap: true,
    diagramType: 'process',
    overview: [
      "This sheet is now grounded in two first-hand Digital Nurture 5.0 technical-interview reports from early August 2026 (Java FSE and Java/React tracks), plus the general DN pipeline pattern from other verifiable sources. Reddit itself is still blocked from direct fetching by this tool, so these notes are built from the text you pasted in, paraphrased into structured notes rather than quoted at length.",
      "Both interviews were scheduled and communicated through <strong>Superset</strong>. Candidates reported to a physical location (in one case, their own college) and were told to stay logged into the interview portal from early morning (9-10 AM) because the call could come at any time — actual interview start times ranged from early afternoon to late afternoon (3:30-4:30 PM), so the wait itself was consistently the most stressful part, longer than the interview.",
      "Panel format varied: sometimes one interviewer sat in person while a second joined via the Superset call and stayed silent throughout; in other cases the remote panelist asked the technical questions. Both interviews were audio/video recorded. Both opened with ID verification, then a self-introduction, then an in-depth project walkthrough — and in both cases, the panel followed up two or three levels deep into whatever the candidate mentioned confidently (e.g. Polymorphism → Annotations → Functional Interfaces → 'write one for us live'). Topic coverage beyond that was explicitly described as <strong>panel-dependent</strong> — some candidates got only Angular/React questions, others got Spring Boot + Microservices + SQL, and one candidate was unexpectedly asked about CI/CD and Agentic AI."
    ],
    concepts: [
      { t: 'Superset', d: 'Cognizant\'s interview/onboarding platform. Interviews are scheduled, recorded, and include an inbuilt live code editor here.' },
      { t: 'K-Point', d: 'Internal LMS tracking deep-skilling attendance and module progress during training.' },
      { t: 'Onsite proctoring', d: 'Confirmed Aug 2026: candidates report physically to a location (e.g. their own college) even though the interview itself runs through Superset\'s portal/call.' },
      { t: 'Panel-dependent scope', d: 'Confirmed pattern: which topics get asked (Spring vs Angular vs React vs CI/CD) varies entirely by which interviewer you draw — prep broadly rather than betting on one stack.' },
      { t: 'Follow-up chaining', d: 'Confirmed technique both interviews used: once you answer a concept confidently, the panel digs 2-3 levels deeper into it rather than moving to a new topic — don\'t namedrop what you can\'t defend.' },
      { t: 'GenC / GenC Next', d: 'Offer tiers. One Aug 2026 report cited approximate packages of ~4 LPA (GenC) and ~6.75 LPA (GenC Next) — treat as one data point, not a guarantee, since these vary by batch and location.' }
    ],
    steps: [
      { t: 'Report and wait', d: 'Log into the Superset portal early (9-10 AM) even though your actual slot may not come until mid-to-late afternoon. Bring ID — both real interviews opened with ID verification.' },
      { t: 'Self-introduction', d: 'Keep it under a minute. Both real panels moved straight from this into project discussion — there was no long HR-style ice-breaker phase.' },
      { t: 'Project deep dive', d: 'Explain the problem your project solves and its architecture before rattling off the tech stack — one candidate specifically noted the panel engaged more when they explained the "why" before the "what".' },
      { t: 'Core Java / OOP rapid-fire', d: 'Both interviews spent significant time here: OOP pillars, String vs StringBuffer, Array vs ArrayList/LinkedList, sorting basics, annotations, functional interfaces.' },
      { t: 'SQL', d: 'Both interviews asked SQL — DDL/DML definitions, writing CRUD queries live, and in one case reading and explaining an already-written complex query in plain English.' },
      { t: 'Live coding in Superset\'s editor', d: 'Simple problems typed live in an inbuilt code editor: prime check, palindrome, Fibonacci, vowel count, character frequency with a HashMap. If the compiler misbehaves with input, expect to be told to just hardcode the test string.' },
      { t: 'Stack-specific round (panel-dependent)', d: 'Spring Boot, Microservices, Angular, React, or even CI/CD and Agentic AI depending entirely on who\'s interviewing you and your track — prep the sheets in this blueprint broadly.' },
      { t: 'HR round', d: 'Short, casual: background, project difficulties, relocation/shift flexibility, hobbies — see the dedicated HR sheet for the exact questions reported.' }
    ],
    qa: [
      { q: "Tell me about yourself / share your background and the projects you've built.", a: "Confirmed opener in both interviews. Keep it tight, then be ready to go deep on ONE project — one candidate was cut off mid-way through describing a second project, suggesting the panel prefers depth on one over breadth across several.", freq: "Confirmed — asked in both Aug 2026 interviews", real: true },
      { q: "Can you explain your project?", a: "The stronger approach, per a real transcript: don't open with the tech stack. Open with why the project exists and who it's for, then move into architecture, and only then the stack. The candidate noted the panel listened without interrupting when they used this structure.", freq: "Confirmed — asked in both interviews", real: true },
      { q: "Why do you have a low CGPA?", a: "Asked directly in one real interview. Answer honestly and briefly — the real candidate cited poor exam time-management and moved on without over-explaining; there's no indication this hurt their outcome.", freq: "Confirmed — asked, Aug 2026", real: true },
      { q: "[After you mention any concept] — okay, now explain that in more depth / build one for us live.", a: "This is the single most important pattern from both real interviews. In one, 'threading' was asked in-depth and the candidate had to admit unfamiliarity after giving only a basic answer. In the other, mentioning 'annotations' led directly to 'what is a Functional Interface' and then 'write one for us' live in the code editor. Never name a concept you can't go two levels deeper on.", freq: "Confirmed pattern in both interviews", real: true },
      { q: "Do they ask about what was specifically taught in deep-skilling?", a: "Inconsistently. One candidate reported the questions were mostly Spring Boot, Java, and SQL, with Angular asked to some friends but not others; another was unexpectedly asked about CI/CD and Agentic AI, which aren't standard deep-skilling topics. It's genuinely panel-dependent, confirmed directly in the comment threads of both posts.", freq: "Confirmed — explicitly discussed in both threads' comments", real: true }
    ],
    takeaways: [
      "The wait is real and reported as more stressful than the interview itself — arrive expecting to be there most of the day, not just for your slot.",
      "Both real interviews followed the same shape: self-intro → deep project walkthrough → Core Java/OOP → SQL → live coding → stack-specific round → brief HR round.",
      "The single highest-value prep habit, confirmed twice: for every concept you mention, be ready for two more levels of follow-up. Shallow name-dropping gets caught immediately.",
      "Scope beyond Core Java/SQL is panel-dependent — don't gamble on skipping Spring, Microservices, React, or even CI/CD basics because 'that's not my track's focus.'",
      "This roadmap and every sheet below now separates green-tagged Q&A (confirmed asked in the Aug 2026 interviews you shared) from cyan-tagged Q&A (commonly reported pattern from other sources) — use the green ones as your highest-priority prep."
    ]
  },

  /* ============================================================ 01 CORE JAVA & OOPs ============================================================ */
  {
    id: 'coreoop',
    num: '01',
    title: 'Core Java & OOPs',
    short: 'Core Java / OOPs',
    tagline: 'The section both real Aug 2026 interviews spent the most time in — and the one where "textbook definition" answers visibly underperformed real-life-example answers.',
    overview: [
      "Java's four OOP pillars — <strong>Encapsulation</strong>, <strong>Inheritance</strong>, <strong>Polymorphism</strong>, and <strong>Abstraction</strong> — are asked in essentially every Java interview, but the real Aug 2026 transcripts show panels rewarding depth over definitions: one candidate specifically explained each pillar with an original real-life example rather than a textbook line, and the panel responded well to it before drilling into Polymorphism specifically.",
      "<strong>Polymorphism</strong> comes in two forms: compile-time (method overloading — same method name, different parameter list, resolved by the compiler) and runtime (method overriding — a subclass redefines a superclass method, resolved at runtime via dynamic dispatch). Know both, with a code example for each, because 'explain polymorphism' was asked directly and led straight into follow-up questions about annotations and functional interfaces in one real interview.",
      "<strong>Annotations</strong> and <strong>Functional Interfaces</strong> are a real, confirmed follow-up chain: a candidate who mentioned annotations was asked to define one, give examples, and then was specifically asked to write a functional interface live in the code editor and use it. A functional interface is simply an interface with exactly one abstract method (optionally marked @FunctionalInterface), which is what makes it usable as the target of a lambda expression."
    ],
    concepts: [
      { t: 'Encapsulation', d: 'Bundling data and the methods that operate on it into one unit (a class), and restricting direct access to internal state via private fields + public getters/setters.' },
      { t: 'Inheritance', d: 'A class (subclass) acquires fields/methods of another (superclass) via `extends`, enabling code reuse and a type hierarchy.' },
      { t: 'Polymorphism (compile-time)', d: 'Method overloading — multiple methods with the same name but different parameter lists in the same class; resolved by the compiler based on argument types.' },
      { t: 'Polymorphism (runtime)', d: 'Method overriding — a subclass provides its own implementation of a method already defined in its superclass; resolved at runtime based on the actual object type.' },
      { t: 'Abstraction', d: 'Exposing only essential behavior while hiding implementation details — achieved via abstract classes or interfaces in Java.' },
      { t: 'String immutability', d: 'A String object\'s contents can never change after creation — any "modification" creates a new String object. This is why StringBuilder/StringBuffer exist for heavy string manipulation.' },
      { t: 'Annotation', d: 'Metadata attached to code (@Override, @SuppressWarnings, @FunctionalInterface...) that doesn\'t change program logic directly but is read by the compiler or frameworks.' },
      { t: 'Functional Interface', d: 'An interface with exactly one abstract method — the target type for a lambda expression. @FunctionalInterface is an optional but recommended marker annotation.' }
    ],
    deep: [
      {
        t: 'Compile-time vs runtime polymorphism, side by side',
        body: "This exact contrast — overloading vs overriding — is worth having ready as a single answer, since a real interview asked for polymorphism generally and expected both forms.",
        code: `// Compile-time (overloading) — resolved by the compiler
class Calculator {
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
}

// Runtime (overriding) — resolved by the actual object type
class Animal {
    void sound() { System.out.println("Some sound"); }
}
class Dog extends Animal {
    @Override
    void sound() { System.out.println("Bark"); }
}

Animal a = new Dog();
a.sound();   // "Bark" — decided at runtime, not by the reference type`
      },
      {
        t: 'String vs StringBuilder vs StringBuffer',
        body: "Reported as a direct question in a real interview. The core distinction: String is immutable; the other two are mutable character sequences. StringBuffer is synchronized (thread-safe, slightly slower); StringBuilder is not (faster, use it unless you specifically need thread-safety).",
        code: `String s = "hello";
s = s + " world";       // creates a NEW String object, doesn't mutate "hello"

StringBuilder sb = new StringBuilder("hello");
sb.append(" world");    // mutates the SAME object, no new allocation

StringBuffer sbuf = new StringBuffer("hello");
sbuf.append(" world");  // same as StringBuilder, but synchronized (thread-safe)`
      },
      {
        t: 'Array vs ArrayList vs LinkedList',
        body: "Also a direct real-interview question. Array is fixed-size and holds primitives or objects; ArrayList is a resizable array (fast random access, slower inserts/removes in the middle); LinkedList is a doubly-linked list (fast inserts/removes at the ends, slower random access).",
        code: `int[] arr = new int[5];                 // fixed size, primitives allowed

ArrayList<Integer> list = new ArrayList<>();
list.add(10);            // resizable, O(1) amortized add at end
list.get(0);              // O(1) random access

LinkedList<Integer> ll = new LinkedList<>();
ll.addFirst(5);            // O(1) insert at head — ArrayList would be O(n) here
ll.get(0);                 // O(n) random access — has to walk the list`
      },
      {
        t: 'Writing a Functional Interface live (this was literally asked)',
        body: "A real candidate was asked to write one from scratch and use it in the editor. This is the shape to have memorized cold — interface with one abstract method, then a lambda implementing it.",
        code: `@FunctionalInterface
interface Greeter {
    String greet(String name);
}

public class Demo {
    public static void main(String[] args) {
        Greeter g = name -> "Hello, " + name + "!";
        System.out.println(g.greet("Bhragu"));
    }
}`
      },
      {
        t: 'Common built-in annotations, with what each does',
        body: "Asked directly ('give some examples') in a real interview — have at least these three ready with one-line explanations.",
        code: `@Override          // asserts this method overrides a superclass/interface method;
                    // compiler errors if it doesn't actually override anything

@SuppressWarnings("unchecked")   // tells the compiler to ignore a specific warning
                                   // category for the annotated element

@FunctionalInterface  // asserts the interface has exactly one abstract method;
                       // compiler errors if a second one is added`
      },
      {
        t: 'Bubble sort (the one the real candidate could explain)',
        body: "Simple O(n²) comparison sort — repeatedly swap adjacent out-of-order elements, one full pass at a time.",
        code: `void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}`
      }
    ],
    qa: [
      { q: "Explain OOP concepts.", a: "Give all four pillars, but back each with a short original real-life example rather than a dictionary definition — that's specifically what worked in a real interview. E.g. Encapsulation: a capsule medicine hides its internal formula, you just interact with the outer shell (the public API).", freq: "Confirmed — asked in both real Aug 2026 interviews", real: true },
      { q: "What is Polymorphism?", a: "Explain both compile-time (overloading) and runtime (overriding) with a one-line code example each. Be ready for a direct follow-up into annotations if you mention them.", freq: "Confirmed — asked directly, led to a real follow-up chain", real: true },
      { q: "What is an Annotation? Give some examples.", a: "Metadata attached to code, read by the compiler or a framework, that doesn't itself change program logic. Examples: @Override, @SuppressWarnings, @FunctionalInterface.", freq: "Confirmed — asked directly, Aug 2026", real: true },
      { q: "What is a Functional Interface? Can you create one for us?", a: "An interface with exactly one abstract method, used as a lambda's target type. Be ready to actually type one live — a real candidate had to write and partially demonstrate one in the interview's code editor.", freq: "Confirmed — asked and demonstrated live, Aug 2026", real: true },
      { q: "Difference between String and StringBuffer / StringBuilder.", a: "String is immutable — every modification creates a new object. StringBuffer and StringBuilder are mutable; StringBuffer is synchronized (thread-safe), StringBuilder isn't (faster, preferred unless you need thread-safety).", freq: "Confirmed — asked directly, Aug 2026", real: true },
      { q: "Difference between Array and ArrayList, and between Array and LinkedList.", a: "Array: fixed size, can hold primitives directly, fastest raw access. ArrayList: resizable wrapper around an array, O(1) random access, costlier middle inserts. LinkedList: doubly-linked nodes, O(1) insert/remove at the ends, O(n) random access.", freq: "Confirmed — asked directly, Aug 2026", real: true },
      { q: "Explain heap sort and bubble sort.", a: "Bubble sort: repeatedly swap adjacent out-of-order elements over multiple passes, O(n²). Heap sort: build a max-heap from the array, then repeatedly swap the root (max) with the last element and re-heapify, O(n log n) — know at least that heap sort is faster and uses a binary heap, even if you can't code it from memory under pressure.", freq: "Confirmed — asked, one real candidate could only answer bubble sort confidently", real: true }
    ],
    takeaways: [
      "Answer OOP pillars with your own real-life example, not a textbook line — this is the one adjustment a real transcript credits with a stronger response.",
      "Never name-drop a concept (annotations, threading, a sorting algorithm) unless you can go two levels deeper on it live — this is exactly how a real candidate got caught out on threading.",
      "String vs StringBuffer/StringBuilder and Array vs ArrayList/LinkedList are not optional prep — both were asked directly in the real interviews you shared.",
      "Be ready to physically type a small functional interface + lambda in a live code editor, not just describe one verbally."
    ]
  },

  /* ============================================================ 02 MULTITHREADING ============================================================ */
  {
    id: 'threading',
    num: '02',
    title: 'Multithreading in Java',
    short: 'Multithreading',
    tagline: 'The one topic a real Aug 2026 candidate explicitly got caught underprepared on — asked for depth, got a basic answer, had to admit unfamiliarity. Don\'t let that be you.',
    diagramType: 'thread',
    overview: [
      "A real interview asked about threading and specifically expected an <strong>in-depth</strong> answer beyond definitions — the candidate gave a basic answer and had to say they weren't familiar with more. This makes threading a genuine gap to close, not just a nice-to-have topic.",
      "The core idea: a Java process can run multiple <strong>threads</strong> concurrently, each an independent path of execution sharing the same memory space. This enables parallelism but introduces the central hard problem — multiple threads reading/writing shared state at the same time can corrupt it, which is what <strong>synchronization</strong> exists to prevent.",
      "Beyond the basic 'what is a thread,' be ready to go deeper: how a thread is created (extending Thread vs implementing Runnable — Runnable is generally preferred since Java doesn't support multiple inheritance and implementing an interface keeps your class free to extend something else), what synchronized does, what a deadlock is and how it happens, and ideally the modern preferred approach — the ExecutorService thread pool — rather than manually managing raw Thread objects."
    ],
    concepts: [
      { t: 'Thread', d: 'An independent path of execution within a process; multiple threads in one JVM process share the same heap memory.' },
      { t: 'Runnable vs Thread', d: 'Implementing Runnable (and passing it to a Thread) is generally preferred over extending Thread directly, since your class remains free to extend another class.' },
      { t: 'synchronized', d: 'A keyword that ensures only one thread at a time can execute a given method/block on a given object — prevents race conditions on shared state.' },
      { t: 'Race condition', d: 'A bug where the outcome depends on the unpredictable timing/interleaving of multiple threads accessing shared data without proper synchronization.' },
      { t: 'Deadlock', d: 'Two or more threads permanently blocked, each waiting on a lock the other holds — no thread can proceed.' },
      { t: 'wait() / notify()', d: 'Low-level mechanisms for threads to coordinate — a thread calls wait() to pause until another thread calls notify()/notifyAll() on the same object.' },
      { t: 'ExecutorService', d: 'A higher-level thread-pool abstraction (java.util.concurrent) — the modern, recommended way to run tasks concurrently instead of manually creating raw Thread objects.' },
      { t: 'volatile', d: 'A keyword ensuring a variable\'s value is always read from/written to main memory directly, not a per-thread cached copy — solves visibility issues (not atomicity).' }
    ],
    deep: [
      {
        t: 'Creating a thread — the two classic ways',
        body: "Know both, but lead with Runnable as the preferred approach and explain why.",
        code: `// Way 1: extend Thread (less flexible — uses up your one superclass slot)
class MyThread extends Thread {
    public void run() { System.out.println("Running via Thread subclass"); }
}

// Way 2: implement Runnable (preferred)
class MyTask implements Runnable {
    public void run() { System.out.println("Running via Runnable"); }
}

new Thread(new MyTask()).start();`
      },
      {
        t: 'A race condition, and the synchronized fix',
        body: "This is the concrete demonstration that shows you understand *why* synchronization exists, not just that the keyword exists.",
        code: `class Counter {
    private int count = 0;

    // WITHOUT synchronized: two threads calling increment() at the same
    // time can both read count=5, both write count=6 — one increment is lost.
    public synchronized void increment() {
        count++;
    }

    public int getCount() { return count; }
}`
      },
      {
        t: 'A minimal deadlock, and how to avoid it',
        body: "Two threads each hold one lock and wait for the other's — classic deadlock. The standard fix: always acquire locks in the same global order across all threads.",
        code: `// Thread A: synchronized(lockA) { synchronized(lockB) { ... } }
// Thread B: synchronized(lockB) { synchronized(lockA) { ... } }
// If A holds lockA and waits for lockB, while B holds lockB and waits
// for lockA — neither can ever proceed. Fix: always lock in the same order.`
      },
      {
        t: 'The modern approach — ExecutorService',
        body: "Manually managing raw Thread objects doesn't scale. A thread pool reuses a fixed set of worker threads across many submitted tasks — this is what real production code uses.",
        code: `ExecutorService executor = Executors.newFixedThreadPool(4);

for (int i = 0; i < 10; i++) {
    executor.submit(() -> System.out.println("Task running on " + Thread.currentThread().getName()));
}

executor.shutdown();  // no new tasks accepted, existing ones finish`
      }
    ],
    qa: [
      { q: "Explain threading in Java (in depth).", a: "Give the full picture, not just a definition: what a thread is, the two ways to create one (Runnable preferred), why synchronization matters (race conditions on shared state), what a deadlock is, and mention ExecutorService as the modern approach. This exact question is where a real candidate stalled after a surface-level answer — going one layer deeper than 'a thread is a lightweight process' is the whole game here.", freq: "Confirmed — asked directly, real candidate underprepared here", real: true },
      { q: "What does the synchronized keyword do?", a: "Ensures only one thread can execute the synchronized method/block on a given object at a time, preventing race conditions when multiple threads read/modify shared state concurrently.", freq: "Very common follow-up to the threading question" },
      { q: "What is a deadlock, and how would you avoid one?", a: "Two or more threads permanently blocked waiting on locks the others hold. The standard prevention strategy is enforcing a consistent global lock-acquisition order across all threads so a circular wait can never form.", freq: "Common follow-up" },
      { q: "Difference between extending Thread and implementing Runnable.", a: "Implementing Runnable is generally preferred since Java classes can only extend one class — if you extend Thread, you can't extend anything else. Implementing Runnable keeps that door open and separates 'the task' from 'the thread executing it.'", freq: "Common" },
      { q: "What's the difference between wait()/notify() and a thread pool (ExecutorService)?", a: "wait()/notify() are low-level primitives for manual thread coordination on a shared object's monitor lock. ExecutorService is a higher-level abstraction that manages a pool of reusable worker threads for you — modern code almost always prefers ExecutorService over hand-rolled Thread + wait/notify logic.", freq: "Occasionally asked as a depth check" }
    ],
    takeaways: [
      "This is a confirmed weak spot in a real Aug 2026 interview — treat 'explain threading' as a guaranteed in-depth question, not a one-liner.",
      "Have a race-condition example and its synchronized fix ready to explain out loud, not just the keyword definition.",
      "Know both thread-creation approaches, but be ready to say why Runnable is generally preferred.",
      "Mention ExecutorService — bringing up the modern approach unprompted signals you know more than the bare textbook definition."
    ]
  },

  /* ============================================================ 03 SQL & DBMS ============================================================ */
  {
    id: 'sqldbms',
    num: '03',
    title: 'SQL & DBMS',
    short: 'SQL & DBMS',
    tagline: 'Asked heavily in both real interviews — writing CRUD queries live, defining DDL/DML, and in one case reading an already-written complex query and explaining it in plain English.',
    overview: [
      "Both real Aug 2026 interviews leaned hard on SQL. One candidate was asked to write full CRUD queries live — create, insert, update, delete — plus a query to copy part of one table into another (solved with an INSERT ... SELECT subquery). The other was asked to define DDL and DML commands directly, and then handed an already-written complex query and asked to explain, in plain English, what it does.",
      "<strong>DDL (Data Definition Language)</strong> — CREATE, ALTER, DROP, TRUNCATE — defines and modifies schema/structure. <strong>DML (Data Manipulation Language)</strong> — INSERT, UPDATE, DELETE, and often SELECT is grouped in loosely — manipulates the actual data within that structure. Some also split out DQL (SELECT alone) and DCL/TCL (GRANT/REVOKE, COMMIT/ROLLBACK) — mentioning this fuller breakdown shows depth beyond the two-bucket version.",
      "The 'explain this query in plain English' style question rewards a specific skill: translating SQL syntax into what it accomplishes for a non-technical listener, rather than reading it back mechanically clause by clause. Practice this explicitly — take a query with a JOIN and a WHERE clause and describe the *business outcome* it produces."
    ],
    concepts: [
      { t: 'DDL', d: 'Data Definition Language — CREATE, ALTER, DROP, TRUNCATE. Defines/modifies database structure (tables, columns, constraints).' },
      { t: 'DML', d: 'Data Manipulation Language — INSERT, UPDATE, DELETE. Manipulates the actual rows of data within existing structures.' },
      { t: 'DQL / DCL / TCL', d: 'Optional finer split: DQL = SELECT (querying data), DCL = GRANT/REVOKE (permissions), TCL = COMMIT/ROLLBACK/SAVEPOINT (transaction control).' },
      { t: 'Primary Key / Foreign Key', d: 'Primary key uniquely identifies a row in its own table; a foreign key references a primary key in another table, enforcing referential integrity.' },
      { t: 'JOIN types', d: 'INNER JOIN returns only matching rows in both tables; LEFT/RIGHT JOIN keep all rows from one side plus matches; FULL JOIN keeps all rows from both.' },
      { t: 'Subquery', d: 'A query nested inside another — used here to copy selected rows from one table into another via INSERT INTO ... SELECT.' },
      { t: 'Normalization', d: 'Organizing tables to reduce data redundancy and avoid update anomalies, typically discussed via 1NF/2NF/3NF.' }
    ],
    deep: [
      {
        t: 'The exact CRUD sequence asked live in a real interview',
        body: "Create → Insert → Update → Delete — have this exact sequence ready to type without hesitation.",
        code: `CREATE TABLE employees (
    id INT PRIMARY KEY,
    name VARCHAR(50),
    department VARCHAR(50),
    salary DECIMAL(10,2)
);

INSERT INTO employees (id, name, department, salary)
VALUES (1, 'Bhragu', 'Engineering', 55000);

UPDATE employees
SET salary = 60000
WHERE id = 1;

DELETE FROM employees
WHERE id = 1;`
      },
      {
        t: 'Copying part of one table into another (the real live question)',
        body: "Solved live with INSERT combined with a subquery — this exact task was asked and solved this way in a real interview. The target table must already exist with compatible columns.",
        code: `-- Copy only Engineering-department rows into an archive table
INSERT INTO employees_archive (id, name, department, salary)
SELECT id, name, department, salary
FROM employees
WHERE department = 'Engineering';`
      },
      {
        t: 'DDL vs DML — the exact definitions asked directly',
        body: "Have these two one-liners memorized cold; they were asked back-to-back as direct definition questions in a real interview.",
        code: `-- DDL: changes STRUCTURE
CREATE TABLE ...      ALTER TABLE ...      DROP TABLE ...

-- DML: changes DATA within existing structure
INSERT INTO ...       UPDATE ...       DELETE FROM ...`
      },
      {
        t: 'Reading a query and explaining it in plain English',
        body: "This mirrors the real 'explain this query for us' task. Practice narrating the outcome, not the syntax: this query finds every department's average salary, but only for departments with more than 5 employees, sorted highest first.",
        code: `SELECT department, AVG(salary) AS avg_salary
FROM employees
GROUP BY department
HAVING COUNT(*) > 5
ORDER BY avg_salary DESC;`
      },
      {
        t: 'The four JOIN types, one query each',
        body: "Standard, but worth having side-by-side since JOINs are a near-universal follow-up to any SQL discussion.",
        code: `-- INNER JOIN — only rows with a match in both tables
SELECT e.name, d.dept_name
FROM employees e
INNER JOIN departments d ON e.dept_id = d.id;

-- LEFT JOIN — all employees, matched department or NULL if none
SELECT e.name, d.dept_name
FROM employees e
LEFT JOIN departments d ON e.dept_id = d.id;`
      }
    ],
    qa: [
      { q: "Write queries to create a table, insert, update, and delete records.", a: "Live CRUD, exactly as shown in the deep dive above — type it cleanly, don't over-explain while typing.", freq: "Confirmed — asked and solved live, Aug 2026", real: true },
      { q: "Write a query to copy part of one table into another table.", a: "INSERT INTO target_table (cols) SELECT cols FROM source_table WHERE condition; — solved this exact way with a subquery in a real interview.", freq: "Confirmed — asked and solved live with a subquery, Aug 2026", real: true },
      { q: "What are DDL commands?", a: "Data Definition Language — CREATE, ALTER, DROP, TRUNCATE — statements that define or modify the database's structure rather than its data.", freq: "Confirmed — asked directly, Aug 2026", real: true },
      { q: "What are DML commands?", a: "Data Manipulation Language — INSERT, UPDATE, DELETE — statements that manipulate the data rows within existing tables.", freq: "Confirmed — asked directly, Aug 2026", real: true },
      { q: "Here's a query — can you explain what it's doing?", a: "Confirmed real task: the panel showed an already-written, non-trivial query and asked for a plain-English explanation, not a syntax walkthrough. Practice narrating outcome over mechanism — 'this finds X for every Y where Z' rather than reading each clause aloud.", freq: "Confirmed — asked directly, Aug 2026", real: true },
      { q: "Explain the different types of JOINs.", a: "INNER (only matches), LEFT (all of the left table + matches), RIGHT (all of the right table + matches), FULL (all rows from both, matched where possible) — have a one-line example query for each ready.", freq: "Very common general SQL question" }
    ],
    takeaways: [
      "SQL was a heavy, confirmed component in both real interviews — don't treat it as secondary to Java/Spring prep.",
      "Practice the exact live-CRUD sequence (create → insert → update → delete) until you can type it without pausing to think about syntax.",
      "The 'copy part of a table' task and the 'explain this query in plain English' task are both confirmed real formats — practice both explicitly, not just writing queries from scratch.",
      "Know DDL vs DML as crisp one-line definitions, since both were asked as direct, no-context questions."
    ]
  },

  /* ============================================================ 04 DSA & LIVE CODING ============================================================ */
  {
    id: 'dsacoding',
    num: '04',
    title: 'DSA & Live Coding Round',
    short: 'DSA / Live Coding',
    tagline: 'Solved in Superset\'s inbuilt code editor with the interviewer watching every line typed. Confirmed real questions were genuinely simple — the pressure is the setting, not the difficulty.',
    overview: [
      "Both real interviews included a short live-coding segment inside Superset's built-in code editor, with the interviewer watching each line as it was typed — not a submit-and-wait format. Confirmed problems asked were deliberately basic: checking if a number is prime, checking a palindrome, generating a Fibonacci series, counting vowels in an input string, and printing character frequency of a string using a HashMap.",
      "A real, useful detail: in one interview, the editor's input mechanism didn't work properly, and the interviewer simply said to hardcode the test string instead of reading real input — stay calm if this happens, it's a known environment quirk, not a test of how you handle broken input.",
      "Beyond the live-coding problems themselves, DSA theory questions overlapped with the Core Java sheet: Array vs LinkedList, and (from other confirmed reports) HashMap vs TreeMap — know the time-complexity trade-offs, not just 'one is ordered and one isn't.'"
    ],
    concepts: [
      { t: 'Time complexity basics', d: 'O(1) constant, O(log n) logarithmic, O(n) linear, O(n log n), O(n²) — be able to name the complexity of whatever you just wrote.' },
      { t: 'HashMap', d: 'Hash-table backed map — O(1) average get/put, no guaranteed ordering of keys.' },
      { t: 'TreeMap', d: 'Red-black-tree backed map — O(log n) get/put, but keys are always kept in sorted order — use it when you need ordering, HashMap when you don\'t.' },
      { t: 'Two-pointer technique', d: 'A common pattern for palindrome checks and array problems — one pointer from each end, moving inward.' },
      { t: 'Heap Sort (conceptually)', d: 'Builds a binary max-heap from the array, then repeatedly extracts the max to the end — O(n log n), in-place, not stable.' }
    ],
    deep: [
      {
        t: 'Check if a number is prime',
        body: "A number is prime if it has no divisors other than 1 and itself — only need to check up to its square root.",
        code: `boolean isPrime(int n) {
    if (n <= 1) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}`
      },
      {
        t: 'Check if a string is a palindrome',
        body: "Two-pointer approach — compare characters from both ends moving inward.",
        code: `boolean isPalindrome(String s) {
    int left = 0, right = s.length() - 1;
    while (left < right) {
        if (s.charAt(left) != s.charAt(right)) return false;
        left++;
        right--;
    }
    return true;
}`
      },
      {
        t: 'Fibonacci series (iterative)',
        body: "Iterative is preferred in an interview setting over naive recursion — no risk of stack overflow or exponential time.",
        code: `void printFibonacci(int n) {
    int a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        System.out.print(a + " ");
        int next = a + b;
        a = b;
        b = next;
    }
}`
      },
      {
        t: 'Count vowels in a name (this exact question was asked)',
        body: "Confirmed real question, asked to take a name as input and print how many vowels it contains.",
        code: `int countVowels(String name) {
    int count = 0;
    String vowels = "aeiouAEIOU";
    for (char c : name.toCharArray()) {
        if (vowels.indexOf(c) != -1) count++;
    }
    return count;
}`
      },
      {
        t: 'Character frequency using a HashMap (this exact question was asked)',
        body: "Confirmed real question, reported as asked to a friend of a candidate in the same interview batch.",
        code: `Map<Character, Integer> charFrequency(String s) {
    Map<Character, Integer> freq = new HashMap<>();
    for (char c : s.toCharArray()) {
        freq.put(c, freq.getOrDefault(c, 0) + 1);
    }
    return freq;
}`
      }
    ],
    qa: [
      { q: "Check if a given number is prime.", a: "Loop divisors only up to the square root of n — the code above is the exact shape to have ready.", freq: "Confirmed — asked live in Superset's editor, Aug 2026", real: true },
      { q: "Check if a string is a palindrome.", a: "Two-pointer comparison from both ends — the code above.", freq: "Confirmed — asked live, Aug 2026", real: true },
      { q: "Print the Fibonacci series.", a: "Iterative approach, not recursive, for a clean interview answer.", freq: "Confirmed — asked live, Aug 2026", real: true },
      { q: "Take a name as input, print the number of vowels in it.", a: "Exact real question — loop the characters, check membership in a vowel set (case-insensitive).", freq: "Confirmed — asked live, Aug 2026, including a compiler input glitch (be ready to hardcode the string if asked)", real: true },
      { q: "Print the character frequency of a string using a HashMap.", a: "Loop characters, use getOrDefault(c, 0) + 1 to build the frequency map — exact real question.", freq: "Confirmed — asked to a peer in the same batch, Aug 2026", real: true },
      { q: "Difference between HashMap and TreeMap.", a: "HashMap: O(1) average access, no ordering guarantee. TreeMap: O(log n) access, but keys stay sorted — pick TreeMap only when you actually need sorted iteration.", freq: "Common DSA theory follow-up" },
      { q: "Difference between Array and LinkedList.", a: "Array: contiguous memory, O(1) random access, O(n) insert/delete in the middle. LinkedList: nodes linked via pointers, O(1) insert/delete at known positions, O(n) random access.", freq: "Confirmed — asked directly, Aug 2026 (also covered in Core Java sheet)", real: true }
    ],
    takeaways: [
      "Confirmed real coding questions were genuinely basic (prime, palindrome, Fibonacci, vowel count, character frequency) — the challenge is typing clean code live under watch, not algorithmic difficulty.",
      "If the editor's input handling breaks, don't panic — a real interviewer simply asked the candidate to hardcode the test string and moved on.",
      "Practice typing these five problems from a blank editor with no autocomplete until they're automatic — that removes the only real source of pressure in this round.",
      "Know HashMap vs TreeMap and Array vs LinkedList as clean, complexity-aware one-liners, since both appeared as direct follow-up theory questions."
    ]
  },

  /* ============================================================ 05 SDLC & TESTING ============================================================ */
  {
    id: 'sdlctesting',
    num: '05',
    title: 'SDLC & Software Testing',
    short: 'SDLC / Testing',
    tagline: 'A confirmed real segment — one interview moved from Java/OOP straight into SDLC, then testing, before returning to Java specifics.',
    overview: [
      "The <strong>Software Development Life Cycle (SDLC)</strong> is the structured process a team follows to build software: Requirement Analysis → Design → Implementation (coding) → Testing → Deployment → Maintenance. Interviewers rarely want a deep dive here at fresher level — they want to confirm you understand the phases exist and roughly what happens in each, then move quickly to testing.",
      "<strong>Waterfall</strong> runs these phases strictly in sequence, each one finishing before the next starts — simple to manage, but inflexible to changing requirements. <strong>Agile</strong> breaks work into short iterations (sprints), delivering working increments repeatedly and adapting based on feedback — the dominant model in modern product teams, including at Cognizant client engagements.",
      "<strong>Testing</strong> is the phase interviewers push on hardest: know the difference between unit testing (a single method/class in isolation, often with a mocking framework), integration testing (multiple components working together), and system testing (the whole application end-to-end), plus black-box testing (testing behavior without knowing internal code) vs white-box testing (testing with knowledge of the internal implementation)."
    ],
    concepts: [
      { t: 'SDLC phases', d: 'Requirement Analysis → Design → Implementation → Testing → Deployment → Maintenance.' },
      { t: 'Waterfall model', d: 'Strictly sequential SDLC — each phase must complete before the next begins. Simple but rigid to change.' },
      { t: 'Agile model', d: 'Iterative SDLC — short sprints delivering working increments, adapting to feedback continuously.' },
      { t: 'Unit testing', d: 'Testing a single method or class in isolation, typically with a framework like JUnit and mocked dependencies.' },
      { t: 'Integration testing', d: 'Testing how multiple components/modules work together once combined.' },
      { t: 'System testing', d: 'Testing the entire application end-to-end against the full requirements.' },
      { t: 'Black-box vs white-box testing', d: 'Black-box tests behavior without knowledge of internal code (inputs/outputs only); white-box tests with full knowledge of the internal implementation.' },
      { t: 'Form data validation', d: 'A commonly asked practical question — validating data from a form entry involves checking required fields, type/format (e.g. email pattern), length/range constraints, and sanitizing against injection before it ever reaches business logic.' }
    ],
    deep: [
      {
        t: 'A minimal JUnit unit test',
        body: "The standard shape of a unit test — arrange, act, assert.",
        code: `@Test
void addsTwoNumbersCorrectly() {
    Calculator calc = new Calculator();
    int result = calc.add(2, 3);
    assertEquals(5, result);
}`
      },
      {
        t: 'Where validation belongs in a Spring Boot form submission',
        body: "Bean Validation (@Valid + annotations like @NotBlank, @Email, @Size) is the standard way to validate incoming form/API data before it reaches your service layer.",
        code: `public class SignupForm {
    @NotBlank
    private String name;

    @Email
    private String email;

    @Size(min = 8)
    private String password;
}

@PostMapping("/signup")
ResponseEntity<?> signup(@RequestBody @Valid SignupForm form) {
    // if validation fails, Spring returns 400 automatically before this runs
    return ResponseEntity.ok().build();
}`
      }
    ],
    qa: [
      { q: "Explain the SDLC phases.", a: "Requirement Analysis, Design, Implementation, Testing, Deployment, Maintenance — briefly describe what happens in each; don't over-elaborate unless asked to go deeper on one.", freq: "Confirmed — asked directly, Aug 2026, right after OOP questions", real: true },
      { q: "What do you know about testing? / Explain types of testing.", a: "Unit (isolated method/class), Integration (multiple components together), System (whole app end-to-end); and separately, black-box (behavior only) vs white-box (internals known).", freq: "Confirmed — asked directly, Aug 2026, immediately after SDLC", real: true },
      { q: "How will you validate data coming from a form entry?", a: "Check required fields are present, validate type/format (e.g. a regex or @Email for email fields), enforce length/range limits, and sanitize input before it reaches business logic — in Spring Boot, this is Bean Validation (@Valid + constraint annotations) applied at the controller boundary.", freq: "Commonly reported Cognizant Java/DN question" },
      { q: "Waterfall vs Agile — which is better?", a: "Neither is universally better — Waterfall suits well-understood, stable requirements; Agile suits projects where requirements evolve and fast feedback matters. Frame it as a trade-off based on project context rather than picking a 'winner.'", freq: "Common general SDLC question" }
    ],
    takeaways: [
      "This is a confirmed real segment, appearing right after core Java/OOP questions in one interview — don't skip it assuming it's 'too basic to ask.'",
      "Keep SDLC phase explanations brief and correct in order — depth isn't usually expected here at fresher level.",
      "Testing types (unit/integration/system, black-box/white-box) are worth having crisp one-line definitions for, since this followed SDLC directly in a real interview.",
      "The form-validation question rewards a concrete, Spring-specific answer (Bean Validation) over a vague 'I'd check the inputs' answer."
    ]
  },

  /* ============================================================ 06 REACT / FRONTEND ============================================================ */
  {
    id: 'reactfrontend',
    num: '06',
    title: 'React & Frontend Basics',
    short: 'React / Frontend',
    tagline: 'Confirmed real segment for the Java/React track — Context API and State vs Props were asked directly. Angular is the alternative stack, entirely panel- and track-dependent.',
    overview: [
      "One real interview was specifically for the Java/React FSE track, and after SQL, the panel switched to React questions: what the <strong>Context API</strong> is, and the <strong>difference between State and Props</strong>. Both are foundational React concepts, not deep framework internals, so a clear conceptual answer is enough at this level.",
      "<strong>State</strong> is data owned and managed inside a component — it can change over time (e.g. via useState) and triggers a re-render when it does. <strong>Props</strong> are data passed into a component from its parent — read-only from the receiving component's perspective; a component can't modify its own props.",
      "The <strong>Context API</strong> solves 'prop drilling' — passing a prop down through many layers of components that don't need it themselves, just to reach a deeply nested child. Context lets you define a value at a high level and let any descendant component read it directly, without every intermediate component having to pass it along explicitly.",
      "Note the confirmed panel-dependence here: some candidates in the same batch were asked Angular instead of React, and some got neither — purely dependent on which interviewer you draw and what track you're mapped to. Prep whichever your actual track syllabus covers, and treat this sheet as the React version of that prep."
    ],
    concepts: [
      { t: 'Component', d: 'A reusable, self-contained piece of UI — in React, typically a function returning JSX.' },
      { t: 'Props', d: 'Data passed into a component from its parent; read-only from the child\'s perspective.' },
      { t: 'State', d: 'Data owned by a component itself, which can change over time and triggers a re-render when updated (via useState in function components).' },
      { t: 'Context API', d: 'A way to share a value across many components without manually passing it down as props through every intermediate layer ("prop drilling").' },
      { t: 'Virtual DOM', d: 'An in-memory representation of the UI that React diffs against the previous version to compute the minimal real-DOM updates needed.' },
      { t: 'useEffect', d: 'A hook for running side effects (data fetching, subscriptions) in response to a component rendering or specific values changing.' }
    ],
    deep: [
      {
        t: 'State vs Props, side by side',
        body: "The direct contrast asked in a real interview — have this exact comparison ready.",
        code: `// Props — passed IN, read-only
function Greeting({ name }) {
    return <h1>Hello, {name}</h1>;
}
<Greeting name="Bhragu" />

// State — owned internally, can change
function Counter() {
    const [count, setCount] = useState(0);
    return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`
      },
      {
        t: 'Context API — avoiding prop drilling',
        body: "Without Context, a theme value would have to be passed as a prop through every layer between App and Button, even components that don't use it.",
        code: `const ThemeContext = React.createContext('light');

function App() {
    return (
        <ThemeContext.Provider value="dark">
            <Toolbar />
        </ThemeContext.Provider>
    );
}

function Button() {
    const theme = useContext(ThemeContext);   // reads directly, no prop chain
    return <button className={theme}>Click</button>;
}`
      }
    ],
    qa: [
      { q: "What is Context API?", a: "A way to share data across many components without manually threading it through props at every intermediate level — you provide a value at a high level with a Provider, and any descendant can read it directly with useContext.", freq: "Confirmed — asked directly, Aug 2026 (Java/React track)", real: true },
      { q: "Difference between State and Props.", a: "Props are passed into a component by its parent and are read-only to that component. State is owned and managed internally by the component itself and can change over time, triggering re-renders.", freq: "Confirmed — asked directly, Aug 2026 (Java/React track)", real: true },
      { q: "What is the Virtual DOM, and why does React use it?", a: "An in-memory copy of the UI tree that React diffs against the previous version to compute the minimal set of real-DOM changes needed, instead of re-rendering the whole page — this is what makes React updates efficient.", freq: "Common general React question" },
      { q: "Basic HTML/CSS questions.", a: "Confirmed to be asked, but reported as straightforward — expect box model, flexbox/grid basics, semantic tags, and CSS specificity at a fresher level rather than anything advanced.", freq: "Confirmed — asked, described as pretty straightforward, Aug 2026", real: true }
    ],
    takeaways: [
      "Context API and State vs Props are confirmed, direct real questions for the React track — know both cold with a code example each.",
      "Whether you get React or Angular questions is explicitly panel- and track-dependent — don't assume your specific stack won't come up just because deep-skilling emphasized something else.",
      "HTML/CSS basics were confirmed asked but at an easy level — a quick refresh of box model, flexbox, and semantic HTML is enough prep.",
      "If your assigned track is Angular rather than React, mirror this same State/Props/Context reasoning onto Angular's equivalents (component inputs/outputs, services for cross-component data)."
    ]
  },

  /* ============================================================ 07 CI/CD & AGENTIC AI ============================================================ */
  {
    id: 'cicdagentic',
    num: '07',
    title: 'CI/CD & Agentic AI — The Wildcard Round',
    short: 'CI/CD / Agentic AI',
    tagline: 'Confirmed but unusual: one real Aug 2026 candidate was specifically asked three questions on CI/CD and Agentic AI — topics outside the standard deep-skilling syllabus. Low-priority prep, but now a known possibility.',
    overview: [
      "A real candidate reported being asked three questions specifically on <strong>CI/CD</strong> and <strong>Agentic AI</strong> — both outside what's typically covered in DN deep-skilling. This appears to be an individual panelist's choice rather than a standard part of the syllabus (consistent with the broader confirmed pattern that topic coverage is panel-dependent), so treat this sheet as insurance rather than a core priority.",
      "<strong>CI/CD</strong> (Continuous Integration / Continuous Delivery or Deployment) is the practice of automatically building, testing, and (optionally) deploying code every time it's pushed — replacing manual, error-prone release processes. Continuous Integration means every code change is automatically built and tested; Continuous Delivery means it's automatically prepared for release; Continuous Deployment goes one step further and automatically releases it to production.",
      "<strong>Agentic AI</strong> refers to AI systems that don't just respond to a single prompt, but can plan, take actions (often via tool/function calls), observe results, and iterate toward a goal with some autonomy — as opposed to a plain LLM that only generates text in response to input. A common underlying pattern is <strong>ReAct</strong> (Reason + Act): the model alternates between reasoning about what to do next and taking an action, using the result to inform the next reasoning step."
    ],
    concepts: [
      { t: 'Continuous Integration (CI)', d: 'Automatically building and testing code every time it\'s pushed to a shared repository — catches integration issues early and often.' },
      { t: 'Continuous Delivery vs Deployment', d: 'Delivery: code is automatically prepared/ready for release, but a human triggers the actual release. Deployment: the release itself is also automated, with no manual step.' },
      { t: 'Pipeline', d: 'The defined sequence of automated stages (build → test → package → deploy) a CI/CD tool runs on each change.' },
      { t: 'Agentic AI', d: 'AI systems that plan, take actions (often via tool calls), observe outcomes, and iterate toward a goal — beyond a single prompt-response exchange.' },
      { t: 'ReAct pattern', d: '"Reason + Act" — the model alternates between explicit reasoning steps and taking an action (e.g. calling a tool), using each action\'s result to inform the next reasoning step.' },
      { t: 'Tool / function calling', d: 'The mechanism by which an LLM can invoke an external function (search the web, run code, query a database) as part of fulfilling a request, rather than only generating text.' }
    ],
    deep: [
      {
        t: 'A minimal CI pipeline (GitHub Actions shape)',
        body: "The general shape any CI tool follows: trigger on push, then run build and test stages in sequence.",
        code: `# .github/workflows/build.yml
on: [push]
jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build with Maven
        run: mvn clean package
      - name: Run tests
        run: mvn test`
      },
      {
        t: 'The ReAct loop, in plain pseudocode',
        body: "Enough structure to explain the pattern out loud without needing a specific framework's syntax.",
        code: `while goal_not_reached:
    thought = model.reason(current_context)
    action  = model.decide_action(thought)   # e.g. "search the web for X"
    result  = execute(action)                 # actual tool call happens here
    current_context = update(current_context, thought, action, result)`
      }
    ],
    qa: [
      { q: "What is CI/CD?", a: "Continuous Integration automatically builds and tests every code change on push; Continuous Delivery automatically prepares a release-ready build; Continuous Deployment goes further and automatically releases to production with no manual trigger.", freq: "Confirmed — asked, Aug 2026 (uncommon, one candidate reported this)", real: true },
      { q: "What is Agentic AI?", a: "AI that can plan, take actions through tools, observe the results, and iterate toward a goal across multiple steps — as opposed to a model that only produces one response to one prompt.", freq: "Confirmed — asked, Aug 2026 (uncommon, one candidate reported this)", real: true },
      { q: "Give an example of how an AI agent decides what to do next.", a: "A common pattern is ReAct: the model reasons about the current situation, chooses and executes an action (often a tool call), observes the outcome, and folds that back into its next reasoning step, repeating until the goal is met.", freq: "Plausible follow-up, not directly confirmed in the transcript" }
    ],
    takeaways: [
      "This is a confirmed but uncommon topic pair — invest light prep here, not the bulk of your time, since it appeared for exactly one reported candidate out of the sources available.",
      "If you do get asked, a clear conceptual answer (what CI/CD automates, what makes an AI 'agentic' vs a plain chatbot) is enough — deep implementation detail is unlikely to be expected at fresher level.",
      "The safest framing if you're unsure of specifics: define the term clearly, give one concrete example, and be honest about the limits of your depth rather than guessing.",
      "This entry is further evidence that panel-dependence is real — don't treat any DN 5.0 syllabus as a hard ceiling on what might come up."
    ]
  },

  /* ============================================================ 08 HR ROUND ============================================================ */
  {
    id: 'hrprep',
    num: '08',
    title: 'HR / Final Round',
    short: 'HR Round',
    tagline: 'Short and casual in both real interviews — but includes at least one question ("did you get any bribe for this interview?") worth being mentally ready for so it doesn\'t throw you.',
    overview: [
      "Both real interviews ended with a brief HR segment immediately after the technical portion, described as calm and non-confrontational — one candidate was even offered snacks at the end. Don't over-prepare rehearsed corporate answers here; both transcripts suggest a natural, honest tone landed well.",
      "The confirmed real questions cover background/fit (why a low CGPA, difficulties faced as a final-year student, why this college), logistics (willingness to relocate, comfort with shift work), and personal (hobbies) — plus one genuinely unusual confirmed question: whether the candidate received any bribe for the interview, almost certainly an integrity/process check rather than a trick question.",
      "Keep answers short, specific, and honest. If a technical answer earlier in the interview wasn't perfect, don't relitigate it here — both real candidates who reported these transcripts described the overall tone as friendly by this point, regardless of a few technical stumbles earlier (e.g. the threading question)."
    ],
    concepts: [
      { t: 'Fit questions', d: 'Why this college, difficulties faced as a student, background — assessing communication and self-awareness, not technical skill.' },
      { t: 'Logistics questions', d: 'Relocation willingness, shift work comfort — often has a real bearing on which project/location you get placed into.' },
      { t: 'Integrity check', d: 'Confirmed real example: being asked directly whether you received any bribe for the interview — answer factually and move on, it\'s not meant to unsettle you.' }
    ],
    qa: [
      { q: "Did you get any bribe for this interview?", a: "Answer simply and factually — 'No.' This is confirmed to have been asked directly and is best treated as a standard integrity/process question, not an accusation.", freq: "Confirmed — asked directly, Aug 2026", real: true },
      { q: "What difficulties have you faced as a 4th-year engineering student?", a: "Pick one genuine, specific challenge (workload balance, a tough subject, project deadlines) and briefly describe how you handled it — avoid vague answers like 'no difficulties.'", freq: "Confirmed — asked directly, Aug 2026", real: true },
      { q: "Why did you choose this college?", a: "A short, honest answer referencing something concrete (location, program reputation, a specific opportunity) works better than a generic answer.", freq: "Confirmed — asked directly, Aug 2026", real: true },
      { q: "Are you willing to relocate? Are you comfortable working in shifts?", a: "Answer honestly based on your actual constraints — this has real bearing on placement, so don't say yes to everything if it isn't true for you.", freq: "Confirmed — asked directly, Aug 2026", real: true },
      { q: "What are your hobbies?", a: "A genuine, brief answer is fine — this is a low-stakes rapport question, not an evaluation point.", freq: "Confirmed — asked directly, Aug 2026", real: true },
      { q: "Why do you have a low CGPA?", a: "Be honest and brief — one real candidate cited poor exam time-management specifically, without over-explaining, and it didn't appear to derail the interview.", freq: "Confirmed — asked directly, Aug 2026", real: true }
    ],
    takeaways: [
      "The HR round in both real interviews was short, friendly, and low-pressure compared to the technical portion — don't over-rehearse it into sounding scripted.",
      "Answer the bribe question plainly and move on — it's a confirmed real question but isn't meant to be adversarial.",
      "Be honest on relocation/shift questions specifically, since these affect actual placement decisions, not just interview scoring.",
      "A calm, honest close is consistent with both real outcomes reported — confidence and genuineness were explicitly called out as more decisive than getting every technical answer perfect."
    ]
  },

  /* ============================================================ 09 SPRING CORE & MAVEN ============================================================ */
  {
    id: 'core',
    num: '09',
    title: 'Spring Core & Maven',
    short: 'Spring Core / Maven',
    tagline: 'The container that creates and wires your objects, and the build tool that gets it there. Understand these two and every later module is just "more stuff living inside this container."',
    diagramType: 'springcore',
    overview: [
      "Before Spring, a Java class that needed a database connection would typically create that connection itself — <code>new DatabaseConnection()</code> right inside the class. That works, but it welds the class to one specific implementation forever. Testing it means dragging a real database along. Swapping implementations means editing every class that used <code>new</code>.",
      "<strong>Inversion of Control (IoC)</strong> flips this: a class stops creating its own dependencies and instead declares what it needs. Something else — the <strong>Spring IoC container</strong> — is responsible for creating those dependencies and handing (\"injecting\") them in. That handing-in step is called <strong>Dependency Injection (DI)</strong>. IoC is the principle; DI is the mechanism Spring uses to achieve it.",
      "<strong>Maven</strong> is unrelated to IoC conceptually, but practically inseparable from using Spring: it downloads the Spring jars your project depends on, compiles your code against them, runs your tests, and packages the result — all driven by one file, <code>pom.xml</code>."
    ],
    concepts: [
      { t: 'IoC (Inversion of Control)', d: 'A design principle where object creation and wiring is handled by a framework/container instead of by your own code calling `new`.' },
      { t: 'Dependency Injection (DI)', d: 'The technique Spring uses to implement IoC — dependencies are "injected" into a class via constructor, setter, or field, rather than constructed inside it.' },
      { t: 'Bean', d: 'Any object whose lifecycle (creation, configuration, wiring, destruction) is managed by the Spring IoC container.' },
      { t: 'ApplicationContext', d: 'The main Spring container interface. A superset of BeanFactory — adds event publishing, AOP support, internationalization, and eager bean initialization.' },
      { t: 'BeanFactory', d: 'The most basic container interface — lazily creates beans only when requested. Rarely used directly today; ApplicationContext is the practical default.' },
      { t: 'pom.xml', d: 'Maven\'s "Project Object Model" file — declares your project\'s dependencies, plugins, build steps, and metadata.' },
      { t: 'Component scanning', d: 'Spring\'s ability to automatically discover classes annotated @Component (and its specializations) on the classpath and register them as beans, without manual XML.' },
      { t: 'Aspect (AOP)', d: 'A modular unit of cross-cutting logic (like logging or security) that can be applied to many methods without editing each one.' }
    ],
    deep: [
      {
        t: 'A minimal pom.xml dependency',
        body: "Every Spring dependency you add is one &lt;dependency&gt; block. Maven resolves its own transitive dependencies automatically.",
        code: `<dependencies>
  <dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-context</artifactId>
    <version>6.1.0</version>
  </dependency>
</dependencies>`
      },
      {
        t: 'The same wiring with annotations',
        body: "@Component marks a class as a bean candidate. @Autowired tells the container to inject a matching bean — here, via the constructor, which is the recommended style because it makes dependencies mandatory and testable.",
        code: `@Component
class PetrolEngine implements Engine { }

@Component
class Car {
    private final Engine engine;

    @Autowired
    Car(Engine engine) {
        this.engine = engine;
    }
}`
      },
      {
        t: 'Java-based config with @Configuration / @Bean',
        body: "For beans you don't own the source of (a third-party class) or need to build conditionally, a @Configuration class with @Bean methods is the modern equivalent of XML — type-safe, refactor-friendly.",
        code: `@Configuration
class AppConfig {
    @Bean
    Engine engine() { return new PetrolEngine(); }

    @Bean
    Car car(Engine engine) { return new Car(engine); }
}`
      },
      {
        t: 'Constructor vs setter injection',
        body: "Constructor injection makes a dependency mandatory and the object immutable/valid the instant it's created — prefer it by default. Setter injection allows optional dependencies and re-configuration later.",
        code: `// constructor injection — engine is required, final
class Car {
    private final Engine engine;
    Car(Engine engine) { this.engine = engine; }
}

// setter injection — optional dependency
class Car {
    private Engine engine;
    @Autowired(required = false)
    void setEngine(Engine engine) { this.engine = engine; }
}`
      },
      {
        t: 'Spring Boot: the same container, zero boilerplate',
        body: "Spring Boot doesn't replace the IoC container — it auto-configures it. @SpringBootApplication combines @Configuration, @ComponentScan, and @EnableAutoConfiguration, which inspects your classpath and pre-wires sensible defaults.",
        code: `@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}`
      }
    ],
    takeaways: [
      "IoC is the principle (don't build your own dependencies); DI is the mechanism (Spring hands them to you).",
      "ApplicationContext is what you'll use in practice — BeanFactory is its lazy, minimal ancestor.",
      "Prefer constructor injection: it makes dependencies explicit, final, and trivially mockable in tests.",
      "Maven's job ends once your classes and dependencies are on the classpath — everything after that (bean wiring) is Spring's job, at runtime.",
      "Spring Boot auto-configuration is not magic — it's @Configuration classes that Spring ships, activated when it detects relevant classes on your classpath."
    ],
    qa: [
      { q: "What is Dependency Injection, and why not just use `new`?", a: "With `new`, a class hardcodes which implementation it depends on, so it can't be swapped or unit-tested in isolation. DI has the container hand in an already-built dependency — usually through the constructor — so the class only depends on an interface/type, not a concrete implementation.", freq: "Extremely common — near-guaranteed in a Spring interview" },
      { q: "Difference between @Component, @Service, @Repository, and @Controller.", a: "All four are specializations of @Component and get picked up identically by component scanning. @Repository additionally translates persistence exceptions into Spring's DataAccessException hierarchy; @Controller/@RestController wire into the web MVC layer; @Service is purely semantic.", freq: "Very common" },
      { q: "What are Spring bean scopes?", a: "Singleton (default — one shared instance per container) and prototype (a new instance every time it's requested) are the two you must know cold; request, session, and application scopes exist for web apps.", freq: "Common" },
      { q: "What happens if two beans of the same type exist and you @Autowired by type?", a: "Spring throws a NoUniqueBeanDefinitionException at startup. Resolve with @Qualifier(\"beanName\") to pick a specific one, or @Primary on one candidate to make it the default.", freq: "Frequently asked as a follow-up" },
      { q: "What does @SpringBootApplication actually do?", a: "Bundles @Configuration, @ComponentScan, and @EnableAutoConfiguration — auto-configuring beans based on what's on the classpath.", freq: "Common for Spring Boot tracks" }
    ]
  },

  /* ============================================================ 10 JPA & HIBERNATE ============================================================ */
  {
    id: 'jpa',
    num: '10',
    title: 'Spring Data JPA + Hibernate',
    short: 'JPA & Hibernate',
    tagline: 'Three layers stacked on top of each other: your repository interface, Spring Data\'s generated implementation, and Hibernate doing the actual SQL.',
    diagramType: 'jpadata',
    overview: [
      "<strong>JPA (Jakarta Persistence API)</strong> is a specification — a set of interfaces and annotations (@Entity, @Id, EntityManager…) that define how Java objects should map to relational database rows. It is not code you can run by itself.",
      "<strong>Hibernate</strong> is the most widely used implementation of that specification — the actual engine that reads your @Entity classes, generates SQL, talks to the JDBC driver, and manages an in-memory cache of loaded objects (the <em>persistence context</em>).",
      "<strong>Spring Data JPA</strong> sits one layer above both. You write a Java <em>interface</em> extending <code>JpaRepository</code> — no implementation — and Spring Data generates a working implementation at startup, using Hibernate underneath."
    ],
    concepts: [
      { t: '@Entity', d: 'Marks a Java class as mapped to a database table. Each instance corresponds to one row.' },
      { t: '@Id / @GeneratedValue', d: '@Id marks the primary key field; @GeneratedValue tells the database/Hibernate how to generate its value.' },
      { t: 'JpaRepository<T,ID>', d: 'A Spring Data interface that gives you save(), findById(), findAll(), delete(), and more — for free, with zero implementation code.' },
      { t: 'Derived query methods', d: 'Repository methods whose SQL is generated purely from their name, e.g. findByEmailAndActiveTrue(String email).' },
      { t: '@Query', d: 'An escape hatch for queries too complex to express as a method name — write JPQL or native SQL directly.' },
      { t: 'Persistence context', d: 'Hibernate\'s in-memory tracking of loaded entities within a session — enables dirty checking and first-level caching.' },
      { t: 'Pageable / Page<T>', d: 'Spring Data\'s built-in abstractions for requesting a page of results with sorting.' }
    ],
    steps: [
      { t: 'You define an @Entity', d: 'A plain Java class annotated with JPA mapping annotations describes the shape of one table.' },
      { t: 'You declare a repository interface', d: 'extends JpaRepository<Entity, IdType> — no method bodies needed for standard CRUD.' },
      { t: 'Spring Data generates the implementation at startup', d: 'It scans your interface, and for every derived-name method, parses the method name into a query.' },
      { t: 'The call reaches Hibernate', d: 'Spring Data\'s generated code delegates to the EntityManager, which Hibernate implements — translating the operation into SQL.' },
      { t: 'Hibernate executes SQL via JDBC', d: 'Results are mapped back into entity objects and tracked in the persistence context.' }
    ],
    deep: [
      {
        t: 'Mapping an entity',
        body: "The annotations describe the table shape; Hibernate reads them via reflection at startup.",
        code: `@Entity
@Table(name = "employees")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String department;
}`
      },
      {
        t: 'A repository with zero implementation',
        body: "JpaRepository already gives you save, findById, findAll, deleteById. The second method here is entirely generated from its name.",
        code: `public interface EmployeeRepository
        extends JpaRepository<Employee, Long> {
    List<Employee> findByDepartment(String department);
}`
      },
      {
        t: 'Custom queries with @Query',
        body: "When a method name would get unreadable, write the query explicitly.",
        code: `public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    @Query("SELECT e FROM Employee e WHERE e.department = :dept AND e.active = true")
    List<Employee> findActiveInDepartment(@Param("dept") String dept);
}`
      },
      {
        t: 'Pagination and sorting',
        body: "Never call findAll() on a table that could have millions of rows.",
        code: `Pageable page = PageRequest.of(0, 20, Sort.by("name").ascending());
Page<Employee> result = employeeRepository.findAll(page);`
      }
    ],
    takeaways: [
      "JPA = spec. Hibernate = implementation of that spec. Spring Data JPA = a repository abstraction built on top of JPA.",
      "You almost never write SQL for basic CRUD — derived query methods and JpaRepository cover it.",
      "Always paginate list endpoints that could grow.",
      "The persistence context is why a modified entity gets saved even without another .save() call — that's Hibernate's dirty checking."
    ],
    qa: [
      { q: "What's the difference between JPA, Hibernate, and Spring Data JPA?", a: "JPA is a specification. Hibernate is a concrete implementation of that spec. Spring Data JPA is a further abstraction generating repository implementations from an interface you write.", freq: "Extremely common" },
      { q: "How does Spring Data JPA generate a query from a method name?", a: "At startup, Spring Data parses the method name using its keyword grammar (findBy, And, GreaterThan, etc.), maps each part to a property, and builds the equivalent JPQL.", freq: "Common" },
      { q: "What is the persistence context, and what is dirty checking?", a: "Hibernate's in-memory tracking of loaded entities. Dirty checking compares an entity's current state to its loaded snapshot at flush/commit and auto-generates an UPDATE for changed fields.", freq: "Common" },
      { q: "What is lazy vs eager fetching, and the N+1 select problem?", a: "Lazy loads an association only when accessed; eager loads immediately. N+1 happens when fetching N parents lazily and then accessing a lazy association on each — 1 query plus N more, usually fixed with JOIN FETCH.", freq: "Common at a more advanced level" }
    ]
  },

  /* ============================================================ 11 SONARQUBE ============================================================ */
  {
    id: 'sonar',
    num: '11',
    title: 'Code Quality & SonarQube',
    short: 'Code Quality / SonarQube',
    tagline: 'A second set of eyes that reads your code without running it — catching bugs, security holes, and slowly-accumulating mess before a reviewer has to.',
    diagramType: 'sonarqube',
    overview: [
      "<strong>Static code analysis</strong> examines source code without executing it. This is different from <strong>runtime testing</strong>, which only tells you whether the specific scenarios you thought to test actually pass.",
      "<strong>SonarQube</strong> runs this static analysis continuously. It doesn't replace tests — the two are complementary.",
      "The <strong>\"clean as you code\"</strong> philosophy focuses the Quality Gate on <em>new code</em> — so every commit you write today is held to a clean standard, and the codebase improves gradually."
    ],
    concepts: [
      { t: 'Code smell', d: 'Not a bug — a maintainability issue. Code that works but is confusing, duplicated, or hard to change safely.' },
      { t: 'Bug', d: 'A coding pattern demonstrably likely to produce incorrect runtime behavior.' },
      { t: 'Vulnerability', d: 'A pattern with a security implication, e.g. SQL injection risk from string concatenation.' },
      { t: 'Cyclomatic complexity', d: 'A number measuring how many independent paths exist through a method.' },
      { t: 'Quality Gate', d: 'A set of pass/fail conditions a build must satisfy — usually wired into CI to block merges.' }
    ],
    deep: [
      {
        t: 'Running an analysis',
        body: "verify runs your build + tests first, so coverage data exists for sonar:sonar to pick up.",
        code: `mvn clean verify sonar:sonar \\
  -Dsonar.host.url=http://localhost:9000 \\
  -Dsonar.login=YOUR_PROJECT_TOKEN`
      },
      {
        t: 'Reading a Quality Gate result',
        body: "A typical default gate checks conditions like these against new code only.",
        code: `Quality Gate: FAILED
✗ New bugs                 : 2   (must be 0)
✓ New vulnerabilities      : 0
✗ Coverage on new code     : 61% (must be ≥ 80%)`
      }
    ],
    takeaways: [
      "Static analysis and tests answer different questions — use both.",
      "\"Clean as you code\" means the Quality Gate is scoped to new/changed code.",
      "Bugs and vulnerabilities are about correctness/security; code smells are about maintainability."
    ],
    qa: [
      { q: "What's the difference between a bug, a vulnerability, and a code smell?", a: "A bug likely causes incorrect runtime behavior. A vulnerability has security implications. A code smell is neither — the code works but is harder to maintain.", freq: "Common — standard SonarQube fundamentals question" },
      { q: "What does 'clean as you code' mean?", a: "New commits are held to a clean standard even if legacy code has old issues — the Gate is scoped to what changed, so teams improve incrementally.", freq: "Fairly common in DevOps/quality-focused rounds" }
    ]
  },

  /* ============================================================ 12 SPRING REST ============================================================ */
  {
    id: 'rest',
    num: '12',
    title: 'Spring REST (Spring Boot 3)',
    short: 'Spring REST',
    tagline: 'How an HTTP request turns into a database call and back into a JSON response — and everything Spring Boot inserts along the way.',
    diagramType: 'springrest',
    overview: [
      "<strong>REST</strong> is an architectural style: resources are identified by URLs, manipulated through standard HTTP methods, and every request is <strong>stateless</strong>.",
      "Spring Boot's job is to remove the boilerplate: <code>@RestController</code> maps URLs to Java methods, and Spring serializes return values to JSON via Jackson.",
      "In a well-structured Spring Boot REST app, the controller stays thin; business logic lives in a service layer; and DTOs decouple the API shape from the database schema."
    ],
    concepts: [
      { t: '@RestController', d: 'Combines @Controller + @ResponseBody — every method\'s return value is written directly to the HTTP response body.' },
      { t: 'DTO', d: 'A plain object shaped for the API contract — decouples what clients see from your internal @Entity structure.' },
      { t: 'ResponseEntity<T>', d: 'Lets you control the full HTTP response — status code, headers, and body.' },
      { t: '@ExceptionHandler / @ControllerAdvice', d: 'Centralizes error handling across all controllers.' },
      { t: 'Spring Boot Actuator', d: 'Built-in production-ready endpoints (/health, /metrics, /info…) for monitoring.' }
    ],
    deep: [
      {
        t: 'A basic CRUD controller',
        body: "Path variables come from the URL, and ResponseEntity lets you set the exact status code returned.",
        code: `@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
    private final EmployeeService service;
    EmployeeController(EmployeeService service) { this.service = service; }

    @GetMapping("/{id}")
    ResponseEntity<EmployeeDto> get(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }
}`
      },
      {
        t: 'Centralized exception handling',
        body: "One class, applied globally via @ControllerAdvice, turns a thrown exception into a consistent JSON error shape.",
        code: `@ControllerAdvice
public class ApiExceptionHandler {
    @ExceptionHandler(EmployeeNotFoundException.class)
    ResponseEntity<ErrorResponse> handleNotFound(EmployeeNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
            .body(new ErrorResponse(ex.getMessage()));
    }
}`
      }
    ],
    takeaways: [
      "Keep controllers thin: parse request → call service → shape response.",
      "Never return @Entity objects directly from a controller — map to a DTO.",
      "ResponseEntity gives you control over status codes."
    ],
    qa: [
      { q: "What does it mean for REST to be 'stateless'?", a: "The server keeps no memory of previous requests — each request must carry everything needed, letting any server instance handle any request.", freq: "Very common" },
      { q: "Difference between @Controller and @RestController.", a: "@Controller returns a view name resolved to HTML. @RestController = @Controller + @ResponseBody, so return values are written directly as JSON.", freq: "Extremely common" },
      { q: "What status codes should GET/POST/PUT/DELETE return?", a: "GET → 200; POST (create) → 201; PUT/PATCH → 200/204; DELETE → 204. Also know 400/401/403/404/500.", freq: "Very common" }
    ]
  },

  /* ============================================================ 13 MICROSERVICES ============================================================ */
  {
    id: 'micro',
    num: '13',
    title: 'Microservices (Spring Boot 3 + Spring Cloud)',
    short: 'Microservices',
    tagline: 'Splitting one application into many small, independently deployable services introduces new problems — Spring Cloud is a toolbox for exactly those problems.',
    diagramType: 'microservices',
    overview: [
      "A <strong>monolith</strong> is one deployable unit. A <strong>microservices architecture</strong> splits functionality into small, independently deployable services, each typically owning its own database.",
      "The cost: discovery, resilience, and configuration now have to be solved explicitly across a network instead of implicitly in-process.",
      "<strong>Spring Cloud</strong> answers these: <strong>Eureka</strong> for discovery, <strong>Spring Cloud Gateway</strong> for routing, <strong>Config Server</strong> for centralized config, <strong>Feign</strong> for declarative calls, and <strong>Circuit Breaker</strong> for graceful failure handling."
    ],
    concepts: [
      { t: 'Service registry / discovery', d: 'A directory (Eureka) services register with on startup, so others can look them up by name instead of a hardcoded address.' },
      { t: 'API Gateway', d: 'A single entry point that routes external client requests to the correct internal service.' },
      { t: 'Feign Client', d: 'A declarative HTTP client — you write an interface, Spring Cloud generates the implementation.' },
      { t: 'Circuit Breaker', d: 'Stops calling a failing/slow dependency after a threshold of failures, failing fast instead of cascading.' },
      { t: 'Saga pattern', d: 'Manages a transaction spanning multiple services as a sequence of local transactions with compensating actions.' }
    ],
    deep: [
      {
        t: 'A Feign client — declarative inter-service calls',
        body: "No HTTP client boilerplate — you declare the interface, Spring Cloud OpenFeign implements it via Eureka.",
        code: `@FeignClient(name = "payment-service")
public class PaymentClient {
    @PostMapping("/api/payments")
    PaymentResult charge(@RequestBody ChargeRequest request);
}`
      },
      {
        t: 'Wrapping a call with a circuit breaker',
        body: "If chargeInternal fails repeatedly, the breaker opens and chargeFallback runs instead.",
        code: `@CircuitBreaker(name = "paymentService", fallbackMethod = "chargeFallback")
public PaymentResult chargeInternal(ChargeRequest request) {
    return paymentClient.charge(request);
}
public PaymentResult chargeFallback(ChargeRequest request, Throwable t) {
    return PaymentResult.pending("Payment service unavailable, retry queued");
}`
      }
    ],
    takeaways: [
      "Every microservices building block exists to answer one specific problem the monolith solved implicitly.",
      "A circuit breaker doesn't fix a failing dependency — it stops that failure from cascading.",
      "Feign clients feel like Spring Data JPA on purpose: declare an interface, get a generated implementation."
    ],
    qa: [
      { q: "Monolith vs microservices — what are the trade-offs?", a: "A monolith is simpler to develop/deploy initially. Microservices let teams deploy/scale independently but introduce discovery, distributed-transaction, and latency problems the monolith didn't have.", freq: "Very common opener for this topic" },
      { q: "Explain the circuit breaker pattern.", a: "Wraps a call to a potentially-failing dependency and tracks failure rate. Above a threshold it 'opens' and fails fast (optionally with a fallback) instead of piling up requests on a dead dependency.", freq: "Very common" },
      { q: "What does an API Gateway do?", a: "The single external entry point that routes requests to the correct internal service, and centralizes cross-cutting concerns like auth and rate limiting.", freq: "Common" }
    ]
  }
];
