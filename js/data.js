// DSA Quest — All Kingdom Content Data
// 5 Kingdoms × 4 Levels each + Boss Battles
// Every level: 3 learn slides, 3 quiz questions, 1 code challenge
// All code examples in Python, C++, and Java

window.DSAQuest = window.DSAQuest || {};

DSAQuest.kingdoms = [

  // ═══════════════════════════════════════════════════════════════
  // KINGDOM 1: STARTER VILLAGE
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'starter-village',
    name: '🌱 Starter Village',
    icon: '🌱',
    description: 'Begin your coding journey! Learn the building blocks of programming.',
    color: '#4ade80',
    levels: [
      // ── Level 1: Hello World ──
      {
        id: 'hello-world',
        name: 'Hello World',
        icon: '👋',
        learn: {
          slides: [
            {
              title: 'What is Programming?',
              content: '<p>Programming is the art of giving <strong>instructions</strong> to a computer.</p><p>Think of it like writing a recipe 🍳 — you list each step, and the computer follows them <em>exactly</em> in order.</p><ul><li>Computers are fast but not smart — they only do what you tell them</li><li>A <strong>program</strong> is a set of instructions written in a language the computer understands</li><li>There are many programming languages: Python, C++, Java, and more!</li></ul>',
              visual: 'none'
            },
            {
              title: 'Your First Program',
              content: '<p>Every programmer\'s journey begins with <strong>Hello World</strong> — a program that simply displays a message on screen.</p><p>This tradition has been around since the 1970s! Let\'s write yours:</p>',
              code: {
                python: 'print("Hello, World!")',
                cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, World!" << endl;\n    return 0;\n}',
                java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, World!");\n    }\n}'
              },
              visual: 'none'
            },
            {
              title: 'How It Works',
              content: '<p>Let\'s break down what just happened:</p><ul><li><strong>Python</strong>: <code>print()</code> is a function that outputs text. Simple and clean!</li><li><strong>C++</strong>: <code>cout</code> sends text to the screen. The program needs a <code>main()</code> function as an entry point.</li><li><strong>Java</strong>: <code>System.out.println()</code> prints text. Everything lives inside a class.</li></ul><p>Key takeaway: The computer reads your code <strong>top to bottom</strong>, line by line.</p>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'What is a program?',
            options: ['A set of instructions for a computer to follow', 'A type of computer hardware', 'An app you download from the internet', 'A video game'],
            correct: 0,
            explanation: 'A program is a set of instructions written in a programming language that tells the computer exactly what to do, step by step.'
          },
          {
            question: 'Which function prints output in Python?',
            options: ['print()', 'echo()', 'output()', 'display()'],
            correct: 0,
            explanation: 'In Python, print() is the built-in function used to display text or values on the screen.'
          },
          {
            question: 'In which order does a computer read your code?',
            options: ['Top to bottom, line by line', 'Bottom to top', 'Randomly', 'All lines at once'],
            correct: 0,
            explanation: 'Computers execute code sequentially — from the first line to the last, one line at a time (unless told otherwise by loops or functions).'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What does this program print?',
          type: 'predict-output',
          prompt: 'Look at the code below. What will appear on the screen when this runs?',
          code: {
            python: 'print("DSA Quest")',
            cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    cout << "DSA Quest";\n    return 0;\n}',
            java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("DSA Quest");\n    }\n}'
          },
          answer: 'DSA Quest',
          hints: ['The print function outputs whatever is inside the quotes.', 'Text inside quotes is called a "string" — it gets displayed exactly as written.']
        }
      },

      // ── Level 2: Variables & Data Types ──
      {
        id: 'variables',
        name: 'Variables & Data Types',
        icon: '📦',
        learn: {
          slides: [
            {
              title: 'What are Variables?',
              content: '<p>A <strong>variable</strong> is like a labeled box 📦 that stores a value.</p><p>You give it a <strong>name</strong> and put something inside. Later, you can look inside the box or change what\'s in it.</p><ul><li><code>name = "Hero"</code> → A box labeled "name" containing "Hero"</li><li><code>score = 100</code> → A box labeled "score" containing 100</li></ul><p>Variables let your program <strong>remember</strong> information!</p>',
              visual: 'array'
            },
            {
              title: 'Data Types',
              content: '<p>Not all data is the same! There are different <strong>types</strong>:</p><ul><li><strong>Integer (int)</strong>: Whole numbers → <code>42</code>, <code>-7</code>, <code>0</code></li><li><strong>Float/Double</strong>: Decimal numbers → <code>3.14</code>, <code>99.5</code></li><li><strong>String</strong>: Text → <code>"Hello"</code>, <code>"DSA Quest"</code></li><li><strong>Boolean</strong>: True or False → <code>True</code>, <code>False</code></li></ul>',
              code: {
                python: 'name = "Hero"       # String\nage = 25            # Integer\nhealth = 99.5       # Float\nis_alive = True     # Boolean\n\nprint(name, age)',
                cpp: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string name = "Hero";\n    int age = 25;\n    double health = 99.5;\n    bool is_alive = true;\n    cout << name << " " << age;\n    return 0;\n}',
                java: 'public class Main {\n    public static void main(String[] args) {\n        String name = "Hero";\n        int age = 25;\n        double health = 99.5;\n        boolean isAlive = true;\n        System.out.println(name + " " + age);\n    }\n}'
              },
              visual: 'none'
            },
            {
              title: 'Using Variables',
              content: '<p>Variables can <strong>change</strong>! That\'s what makes them "variable".</p><p>You can also use them in <strong>calculations</strong>:</p><ul><li>Reassign: <code>score = 100</code> then <code>score = 200</code> — now it\'s 200!</li><li>Math: <code>total = price * quantity</code></li><li>Combine: <code>greeting = "Hello, " + name</code></li></ul>',
              code: {
                python: 'x = 10\nprint(x)      # 10\nx = 20\nprint(x)      # 20\n\na = 5\nb = 3\nprint(a + b)  # 8',
                cpp: 'int x = 10;\ncout << x << endl;  // 10\nx = 20;\ncout << x << endl;  // 20\n\nint a = 5, b = 3;\ncout << a + b;      // 8',
                java: 'int x = 10;\nSystem.out.println(x);  // 10\nx = 20;\nSystem.out.println(x);  // 20\n\nint a = 5, b = 3;\nSystem.out.println(a + b);  // 8'
              },
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'What is a variable?',
            options: ['A named container that stores data', 'A type of loop', 'A mathematical equation', 'A function that prints output'],
            correct: 0,
            explanation: 'A variable is like a labeled box — you give it a name and store a value inside it. You can read or change that value anytime.'
          },
          {
            question: 'What data type is used to store text like "Hello"?',
            options: ['String', 'Integer', 'Boolean', 'Float'],
            correct: 0,
            explanation: 'Strings are used to represent text. They are always enclosed in quotes (single or double).'
          },
          {
            question: 'What does this Python code output?\n\nx = 10\nx = 20\nprint(x)',
            options: ['20', '10', '30', 'Error'],
            correct: 0,
            explanation: 'When you assign a new value to a variable, the old value is replaced. After x = 20, the variable x holds 20.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What number does this program print?',
          type: 'predict-output',
          prompt: 'Follow the operations step by step and predict the final output.',
          code: {
            python: 'a = 5\nb = 3\nprint(a + b)',
            cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int a = 5;\n    int b = 3;\n    cout << a + b;\n    return 0;\n}',
            java: 'public class Main {\n    public static void main(String[] args) {\n        int a = 5;\n        int b = 3;\n        System.out.println(a + b);\n    }\n}'
          },
          answer: '8',
          hints: ['a is 5 and b is 3.', 'The + operator adds the two values together: 5 + 3 = ?']
        }
      },

      // ── Level 3: Conditionals ──
      {
        id: 'conditionals',
        name: 'Conditionals (If/Else)',
        icon: '🔀',
        learn: {
          slides: [
            {
              title: 'Making Decisions',
              content: '<p>Programs often need to <strong>make choices</strong> — just like you do every day!</p><p>Imagine a fork in the road 🛤️:</p><ul><li>If it\'s raining → take an umbrella</li><li>Else → wear sunglasses</li></ul><p><strong>Conditional statements</strong> let your program choose different paths based on whether a condition is <code>True</code> or <code>False</code>.</p>',
              visual: 'none'
            },
            {
              title: 'If-Else Statements',
              content: '<p>The <code>if</code> statement checks a condition. If it\'s true, it runs the code inside. Otherwise, the <code>else</code> block runs.</p><p>You can also use <code>elif</code> (Python) or <code>else if</code> (C++/Java) for multiple conditions:</p>',
              code: {
                python: 'score = 85\n\nif score >= 90:\n    print("A grade")\nelif score >= 80:\n    print("B grade")\nelif score >= 70:\n    print("C grade")\nelse:\n    print("Need improvement")',
                cpp: 'int score = 85;\n\nif (score >= 90) {\n    cout << "A grade";\n} else if (score >= 80) {\n    cout << "B grade";\n} else if (score >= 70) {\n    cout << "C grade";\n} else {\n    cout << "Need improvement";\n}',
                java: 'int score = 85;\n\nif (score >= 90) {\n    System.out.println("A grade");\n} else if (score >= 80) {\n    System.out.println("B grade");\n} else if (score >= 70) {\n    System.out.println("C grade");\n} else {\n    System.out.println("Need improvement");\n}'
              },
              visual: 'none'
            },
            {
              title: 'Comparison Operators',
              content: '<p>To build conditions, you need <strong>comparison operators</strong>:</p><ul><li><code>==</code> → Equal to (is 5 == 5? Yes!)</li><li><code>!=</code> → Not equal to</li><li><code>&lt;</code> → Less than</li><li><code>&gt;</code> → Greater than</li><li><code>&lt;=</code> → Less than or equal</li><li><code>&gt;=</code> → Greater than or equal</li></ul><p>⚠️ Common mistake: <code>=</code> is for assignment, <code>==</code> is for comparison!</p>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'What does an if statement do?',
            options: ['Executes code only if a condition is true', 'Always executes the code inside it', 'Repeats code multiple times', 'Defines a new variable'],
            correct: 0,
            explanation: 'An if statement checks a condition. The code inside only runs when that condition evaluates to True.'
          },
          {
            question: 'What does this code output?\n\nx = 15\nif x > 10:\n    print("big")\nelse:\n    print("small")',
            options: ['big', 'small', 'Error', '15'],
            correct: 0,
            explanation: 'Since x is 15 and 15 > 10 is True, the program prints "big".'
          },
          {
            question: 'Which operator checks if two values are equal?',
            options: ['==', '=', '!=', '>='],
            correct: 0,
            explanation: '== is the equality operator. A single = is used for assignment (storing a value), not comparison.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What does this program print?',
          type: 'predict-output',
          prompt: 'Think about what 7 % 2 equals (% gives the remainder of division).',
          code: {
            python: 'x = 7\nif x % 2 == 0:\n    print("even")\nelse:\n    print("odd")',
            cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int x = 7;\n    if (x % 2 == 0) {\n        cout << "even";\n    } else {\n        cout << "odd";\n    }\n    return 0;\n}',
            java: 'public class Main {\n    public static void main(String[] args) {\n        int x = 7;\n        if (x % 2 == 0) {\n            System.out.println("even");\n        } else {\n            System.out.println("odd");\n        }\n    }\n}'
          },
          answer: 'odd',
          hints: ['The % operator gives the remainder: 7 ÷ 2 = 3 remainder 1.', '7 % 2 == 1, which is NOT equal to 0, so the else branch runs.']
        }
      },

      // ── Level 4: Loops ──
      {
        id: 'loops',
        name: 'Loops',
        icon: '🔄',
        learn: {
          slides: [
            {
              title: 'Repeating Actions',
              content: '<p><strong>Loops</strong> let you repeat code without writing it over and over.</p><p>Imagine running laps around a track 🏃 — you keep going until you\'ve completed all your laps.</p><p>Without loops, printing numbers 1 to 1000 would need 1000 print statements. With a loop? Just 2 lines!</p>',
              visual: 'none'
            },
            {
              title: 'For Loops',
              content: '<p>A <strong>for loop</strong> repeats code a specific number of times:</p>',
              code: {
                python: '# Print numbers 0 to 4\nfor i in range(5):\n    print(i)\n\n# Output: 0, 1, 2, 3, 4',
                cpp: '// Print numbers 0 to 4\nfor (int i = 0; i < 5; i++) {\n    cout << i << endl;\n}\n// Output: 0, 1, 2, 3, 4',
                java: '// Print numbers 0 to 4\nfor (int i = 0; i < 5; i++) {\n    System.out.println(i);\n}\n// Output: 0, 1, 2, 3, 4'
              },
              visual: 'none'
            },
            {
              title: 'While Loops',
              content: '<p>A <strong>while loop</strong> repeats as long as a condition is true:</p><p>⚠️ Be careful! If the condition never becomes false, you get an <strong>infinite loop</strong> (the program runs forever).</p>',
              code: {
                python: 'count = 0\nwhile count < 3:\n    print("Count:", count)\n    count += 1\n\n# Output:\n# Count: 0\n# Count: 1\n# Count: 2',
                cpp: 'int count = 0;\nwhile (count < 3) {\n    cout << "Count: " << count << endl;\n    count++;\n}\n// Count: 0, Count: 1, Count: 2',
                java: 'int count = 0;\nwhile (count < 3) {\n    System.out.println("Count: " + count);\n    count++;\n}\n// Count: 0, Count: 1, Count: 2'
              },
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'What does a loop do?',
            options: ['Repeats code multiple times', 'Stops the program', 'Checks a condition once', 'Defines a variable'],
            correct: 0,
            explanation: 'Loops are used to execute a block of code repeatedly, either a fixed number of times (for) or while a condition holds (while).'
          },
          {
            question: 'How many times does this loop run?\n\nfor i in range(3):\n    print(i)',
            options: ['3 times (prints 0, 1, 2)', '4 times (prints 0, 1, 2, 3)', '2 times (prints 1, 2)', '1 time (prints 3)'],
            correct: 0,
            explanation: 'range(3) generates numbers 0, 1, 2 — that\'s 3 iterations. range(n) always gives n numbers starting from 0.'
          },
          {
            question: 'When does a while loop stop?',
            options: ['When its condition becomes false', 'After exactly 10 iterations', 'When it prints something', 'It never stops'],
            correct: 0,
            explanation: 'A while loop checks its condition before each iteration. When the condition becomes false, the loop stops.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What number does this program print?',
          type: 'predict-output',
          prompt: 'Trace through the loop, adding each value of i to total.',
          code: {
            python: 'total = 0\nfor i in range(1, 4):\n    total += i\nprint(total)',
            cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int total = 0;\n    for (int i = 1; i < 4; i++) {\n        total += i;\n    }\n    cout << total;\n    return 0;\n}',
            java: 'public class Main {\n    public static void main(String[] args) {\n        int total = 0;\n        for (int i = 1; i < 4; i++) {\n            total += i;\n        }\n        System.out.println(total);\n    }\n}'
          },
          answer: '6',
          hints: ['range(1, 4) gives: 1, 2, 3', 'total starts at 0. After each loop: 0+1=1, 1+2=3, 3+3=6']
        }
      }
    ],

    // ── BOSS: The Syntax Wizard ──
    boss: {
      name: '🧙 The Syntax Wizard',
      description: 'The Syntax Wizard guards the gate to Array Fortress! Prove your mastery of programming basics to pass!',
      questions: [
        {
          question: 'What is the output?\n\nx = "5"\ny = "3"\nprint(x + y)',
          options: ['53', '8', 'Error', '35'],
          correct: 0,
          explanation: 'Since x and y are strings (in quotes), the + operator concatenates them: "5" + "3" = "53", not 8!'
        },
        {
          question: 'How many times does this loop print "Hi"?\n\nfor i in range(2, 5):\n    print("Hi")',
          options: ['3', '4', '2', '5'],
          correct: 0,
          explanation: 'range(2, 5) gives 2, 3, 4 — that\'s 3 numbers, so "Hi" prints 3 times.'
        },
        {
          question: 'What does this code print?\n\na = 10\nif a > 5:\n    a = a + 1\nif a > 10:\n    a = a + 1\nprint(a)',
          options: ['12', '11', '10', '16'],
          correct: 0,
          explanation: 'First if: 10 > 5 is true, so a becomes 11. Second if: 11 > 10 is true, so a becomes 12.'
        },
        {
          question: 'Which of these is a boolean value?',
          options: ['True', '"True"', '1', 'yes'],
          correct: 0,
          explanation: 'True (without quotes) is a boolean literal. "True" with quotes is a string. 1 is an integer. yes is an undefined variable.'
        },
        {
          question: 'What is the output?\n\nfor i in range(3):\n    for j in range(2):\n        pass\nprint(i, j)',
          options: ['2 1', '3 2', '2 2', 'Error'],
          correct: 0,
          explanation: 'After the loops finish, i = 2 (last value from range(3)) and j = 1 (last value from range(2)). Python keeps loop variables after the loop ends.'
        }
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // KINGDOM 2: ARRAY FORTRESS
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'array-fortress',
    name: '⚔️ Array Fortress',
    icon: '⚔️',
    description: 'Master the most fundamental data structure — the mighty Array!',
    color: '#60a5fa',
    levels: [
      // ── Level 1: What are Arrays? ──
      {
        id: 'arrays-intro',
        name: 'What are Arrays?',
        icon: '📊',
        learn: {
          slides: [
            {
              title: 'Collections of Data',
              content: '<p>An <strong>array</strong> is a collection of items stored in a <strong>fixed order</strong>.</p><p>Think of it like a row of lockers 🔢 — each locker has a number (index) and contains something.</p><ul><li>All items are stored <strong>next to each other</strong> in memory</li><li>Each item has a position called an <strong>index</strong></li><li>Indexing starts at <strong>0</strong> (not 1!)</li></ul>',
              visual: 'array'
            },
            {
              title: 'Creating Arrays',
              content: '<p>Here\'s how to create an array in different languages:</p>',
              code: {
                python: '# Python uses "lists" (dynamic arrays)\nnumbers = [10, 20, 30, 40, 50]\nfruits = ["apple", "banana", "cherry"]\n\nprint(numbers)  # [10, 20, 30, 40, 50]\nprint(len(numbers))  # 5',
                cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int numbers[] = {10, 20, 30, 40, 50};\n    int size = sizeof(numbers) / sizeof(numbers[0]);\n    cout << size;  // 5\n    return 0;\n}',
                java: 'public class Main {\n    public static void main(String[] args) {\n        int[] numbers = {10, 20, 30, 40, 50};\n        System.out.println(numbers.length);  // 5\n    }\n}'
              },
              visual: 'array'
            },
            {
              title: 'Accessing Elements',
              content: '<p>Use the <strong>index</strong> to access any element instantly — this is O(1), meaning it takes the same time regardless of array size!</p><ul><li><code>numbers[0]</code> → First element (10)</li><li><code>numbers[2]</code> → Third element (30)</li><li><code>numbers[4]</code> → Last element (50)</li></ul><p>⚠️ Accessing an index that doesn\'t exist causes an <strong>error</strong>!</p>',
              code: {
                python: 'numbers = [10, 20, 30, 40, 50]\n\nprint(numbers[0])   # 10 (first)\nprint(numbers[2])   # 30 (third)\nprint(numbers[-1])  # 50 (last in Python!)',
                cpp: 'int numbers[] = {10, 20, 30, 40, 50};\n\ncout << numbers[0] << endl;  // 10\ncout << numbers[2] << endl;  // 30\ncout << numbers[4] << endl;  // 50',
                java: 'int[] numbers = {10, 20, 30, 40, 50};\n\nSystem.out.println(numbers[0]);  // 10\nSystem.out.println(numbers[2]);  // 30\nSystem.out.println(numbers[4]);  // 50'
              },
              visual: 'array'
            }
          ]
        },
        quiz: [
          {
            question: 'What index does the FIRST element of an array have?',
            options: ['0', '1', '-1', 'It depends on the language'],
            correct: 0,
            explanation: 'In nearly all programming languages (Python, C++, Java, etc.), array indexing starts at 0. The first element is at index 0.'
          },
          {
            question: 'If an array has 5 elements, what is the index of the LAST element?',
            options: ['4', '5', '3', '6'],
            correct: 0,
            explanation: 'With 0-based indexing, an array of 5 elements has indices 0, 1, 2, 3, 4. The last index is always length - 1.'
          },
          {
            question: 'What is the time complexity of accessing an element by index?',
            options: ['O(1) — constant time', 'O(n) — linear time', 'O(log n)', 'O(n²)'],
            correct: 0,
            explanation: 'Array access by index is O(1) because elements are stored contiguously in memory — the computer can jump directly to any position.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What does this program print?',
          type: 'predict-output',
          prompt: 'Remember: array indexing starts at 0!',
          code: {
            python: 'arr = [5, 10, 15, 20]\nprint(arr[2])',
            cpp: '#include <iostream>\nusing namespace std;\nint main() {\n    int arr[] = {5, 10, 15, 20};\n    cout << arr[2];\n    return 0;\n}',
            java: 'public class Main {\n    public static void main(String[] args) {\n        int[] arr = {5, 10, 15, 20};\n        System.out.println(arr[2]);\n    }\n}'
          },
          answer: '15',
          hints: ['Index 0 → 5, Index 1 → 10, Index 2 → ?', 'Count from 0: the element at index 2 is the THIRD one.']
        }
      },

      // ── Level 2: Array Operations ──
      {
        id: 'array-operations',
        name: 'Array Operations',
        icon: '🔧',
        learn: {
          slides: [
            {
              title: 'Modifying Arrays',
              content: '<p>Arrays aren\'t just for reading — you can <strong>modify</strong> them!</p><ul><li><strong>Update</strong>: Change a value at an index</li><li><strong>Insert</strong>: Add a new element</li><li><strong>Delete</strong>: Remove an element</li><li><strong>Append</strong>: Add to the end</li></ul>',
              visual: 'array'
            },
            {
              title: 'Common Operations',
              content: '<p>Let\'s see these operations in code:</p>',
              code: {
                python: 'arr = [1, 2, 3]\n\n# Append (add to end)\narr.append(4)      # [1, 2, 3, 4]\n\n# Insert at index 1\narr.insert(1, 99)  # [1, 99, 2, 3, 4]\n\n# Delete by index\narr.pop(0)         # [99, 2, 3, 4]\n\n# Update\narr[0] = 100       # [100, 2, 3, 4]\n\nprint(arr)',
                cpp: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> arr = {1, 2, 3};\n    arr.push_back(4);           // append\n    arr.insert(arr.begin()+1, 99); // insert\n    arr.erase(arr.begin());     // delete first\n    arr[0] = 100;               // update\n    for (int x : arr) cout << x << " ";\n    return 0;\n}',
                java: 'import java.util.ArrayList;\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Integer> arr = new ArrayList<>();\n        arr.add(1); arr.add(2); arr.add(3);\n        arr.add(4);        // append\n        arr.add(1, 99);    // insert at index 1\n        arr.remove(0);     // delete first\n        arr.set(0, 100);   // update\n        System.out.println(arr);\n    }\n}'
              },
              visual: 'array'
            },
            {
              title: 'Time Complexity of Operations',
              content: '<p>Not all operations are equally fast:</p><ul><li><strong>Access by index</strong>: O(1) ⚡ — instant!</li><li><strong>Append to end</strong>: O(1) ⚡ — fast!</li><li><strong>Insert at beginning</strong>: O(n) 🐢 — must shift all elements!</li><li><strong>Delete from beginning</strong>: O(n) 🐢 — must shift all elements!</li><li><strong>Search for a value</strong>: O(n) 🐢 — may need to check every element</li></ul><p>Key insight: Operations at the <strong>end</strong> are fast; operations at the <strong>beginning</strong> are slow!</p>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'Which array operation is the fastest?',
            options: ['Access by index — O(1)', 'Insert at beginning — O(n)', 'Search for a value — O(n)', 'Delete from middle — O(n)'],
            correct: 0,
            explanation: 'Accessing an element by its index is O(1) — the computer calculates the memory address directly. No shifting or searching needed.'
          },
          {
            question: 'Why is inserting at the beginning of an array slow?',
            options: ['All existing elements must be shifted right', 'The array needs to be sorted first', 'It requires a new array to be created', 'The computer must restart'],
            correct: 0,
            explanation: 'When you insert at position 0, every existing element needs to move one position to the right to make room. This takes O(n) time.'
          },
          {
            question: 'What is the result of:\narr = [1, 2, 3]\narr.append(4)\nprint(len(arr))',
            options: ['4', '3', '5', 'Error'],
            correct: 0,
            explanation: 'The original array has 3 elements. After append(4), it has 4 elements. len() returns the count of elements.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What does this program print?',
          type: 'predict-output',
          prompt: 'Trace through each operation carefully.',
          code: {
            python: 'arr = [1, 2, 3]\narr.append(4)\narr.pop(0)\nprint(arr)',
            cpp: '// Equivalent in C++ using vector:\n// vector<int> arr = {1,2,3};\n// arr.push_back(4); arr.erase(arr.begin());\n// Output: same as Python',
            java: '// Equivalent in Java:\n// Same logic, same output'
          },
          answer: '[2, 3, 4]',
          hints: ['Start: [1, 2, 3]. After append(4): [1, 2, 3, 4].', 'pop(0) removes the element at index 0 (the first element).']
        }
      },

      // ── Level 3: Linear Search ──
      {
        id: 'linear-search',
        name: 'Linear Search',
        icon: '🔍',
        learn: {
          slides: [
            {
              title: 'Finding an Item',
              content: '<p>How do you find a specific book on a messy shelf? You check <strong>one by one</strong>, from left to right!</p><p><strong>Linear Search</strong> does exactly that — it checks each element in order until it finds what it\'s looking for (or reaches the end).</p><ul><li>Start from the first element</li><li>Compare each element with the target</li><li>If found → return the index</li><li>If not found after checking all → return -1</li></ul>',
              visual: 'array'
            },
            {
              title: 'Implementation',
              content: '<p>Let\'s code linear search:</p>',
              code: {
                python: 'def linear_search(arr, target):\n    for i in range(len(arr)):\n        if arr[i] == target:\n            return i  # Found!\n    return -1  # Not found\n\nnumbers = [4, 2, 7, 1, 9, 3]\nresult = linear_search(numbers, 7)\nprint(result)  # 2',
                cpp: '#include <iostream>\nusing namespace std;\n\nint linearSearch(int arr[], int n, int target) {\n    for (int i = 0; i < n; i++) {\n        if (arr[i] == target)\n            return i;\n    }\n    return -1;\n}\n\nint main() {\n    int arr[] = {4, 2, 7, 1, 9, 3};\n    cout << linearSearch(arr, 6, 7);  // 2\n    return 0;\n}',
                java: 'public class Main {\n    static int linearSearch(int[] arr, int target) {\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] == target)\n                return i;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {4, 2, 7, 1, 9, 3};\n        System.out.println(linearSearch(arr, 7));  // 2\n    }\n}'
              },
              visual: 'array'
            },
            {
              title: 'Time Complexity',
              content: '<p><strong>Time Complexity: O(n)</strong></p><ul><li><strong>Best case</strong>: O(1) — target is the first element!</li><li><strong>Worst case</strong>: O(n) — target is last or not present</li><li><strong>Average case</strong>: O(n/2) ≈ O(n)</li></ul><p>Linear search works on <strong>any array</strong> (sorted or unsorted). It\'s simple but can be slow for large arrays.</p><p>Can we do better? Yes — if the array is sorted! 🚀</p>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'How does linear search find an element?',
            options: ['Checks each element one by one from start to end', 'Jumps to the middle first', 'Sorts the array then searches', 'Uses a hash function'],
            correct: 0,
            explanation: 'Linear search is the simplest search algorithm — it sequentially checks every element until it finds the target or exhausts the array.'
          },
          {
            question: 'What does linear search return if the element is NOT found?',
            options: ['-1 (by convention)', '0', 'null', 'The last element'],
            correct: 0,
            explanation: 'By convention, search functions return -1 to indicate the element was not found. This distinguishes it from index 0.'
          },
          {
            question: 'What is the worst-case time complexity of linear search?',
            options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'],
            correct: 0,
            explanation: 'In the worst case (element is last or not present), linear search must check all n elements, giving O(n).'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What index does the search return?',
          type: 'predict-output',
          prompt: 'Trace through the array element by element.',
          code: {
            python: 'def linear_search(arr, target):\n    for i in range(len(arr)):\n        if arr[i] == target:\n            return i\n    return -1\n\nprint(linear_search([8, 3, 5, 1, 9], 5))',
            cpp: '// Same logic in C++\n// arr = {8, 3, 5, 1, 9}, target = 5\n// Check index 0: 8 ≠ 5\n// Check index 1: 3 ≠ 5\n// Check index 2: 5 == 5 → return 2',
            java: '// Same logic in Java\n// Returns index where 5 is found'
          },
          answer: '2',
          hints: ['Check each element: index 0 is 8, index 1 is 3, index 2 is...', '5 is found at index 2.']
        }
      },

      // ── Level 4: Binary Search ──
      {
        id: 'binary-search',
        name: 'Binary Search',
        icon: '⚡',
        learn: {
          slides: [
            {
              title: 'A Faster Way to Search',
              content: '<p>Imagine looking up a word in a <strong>dictionary</strong> 📖. Do you start from page 1? No! You open it in the <strong>middle</strong> and decide whether to go left or right.</p><p><strong>Binary Search</strong> works the same way:</p><ul><li>⚠️ <strong>Requires a sorted array!</strong></li><li>Look at the middle element</li><li>If target equals middle → found!</li><li>If target is smaller → search left half</li><li>If target is larger → search right half</li><li>Repeat until found or nothing left</li></ul>',
              visual: 'array'
            },
            {
              title: 'Step-by-Step Example',
              content: '<p>Find <strong>7</strong> in [1, 3, 5, 7, 9, 11, 13]:</p><ol><li>Middle = 7 at index 3. Target is 7. <strong>Found!</strong></li></ol><p>Find <strong>11</strong>:</p><ol><li>Middle = 7. 11 > 7 → search right: [9, 11, 13]</li><li>Middle = 11. <strong>Found!</strong></li></ol><p>Only 2 steps instead of 6! That\'s the power of binary search.</p>',
              code: {
                python: 'def binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    \n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    \n    return -1\n\narr = [1, 3, 5, 7, 9, 11, 13]\nprint(binary_search(arr, 7))  # 3',
                cpp: '#include <iostream>\nusing namespace std;\n\nint binarySearch(int arr[], int n, int target) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = (low + high) / 2;\n        if (arr[mid] == target) return mid;\n        else if (arr[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}\n\nint main() {\n    int arr[] = {1,3,5,7,9,11,13};\n    cout << binarySearch(arr, 7, 7);  // 3\n    return 0;\n}',
                java: 'public class Main {\n    static int binarySearch(int[] arr, int target) {\n        int low = 0, high = arr.length - 1;\n        while (low <= high) {\n            int mid = (low + high) / 2;\n            if (arr[mid] == target) return mid;\n            else if (arr[mid] < target) low = mid + 1;\n            else high = mid - 1;\n        }\n        return -1;\n    }\n\n    public static void main(String[] args) {\n        int[] arr = {1,3,5,7,9,11,13};\n        System.out.println(binarySearch(arr, 7));  // 3\n    }\n}'
              },
              visual: 'array'
            },
            {
              title: 'Time Complexity: O(log n)',
              content: '<p><strong>Binary search is O(log n)</strong> — exponentially faster than linear search!</p><ul><li>Array of 100 elements: max ~7 steps (instead of 100)</li><li>Array of 1,000,000 elements: max ~20 steps (instead of 1,000,000!)</li></ul><p>The catch: <strong>the array must be sorted</strong>. If it\'s not sorted, binary search gives wrong results.</p><table><tr><th>Algorithm</th><th>Time</th><th>Requires Sorted?</th></tr><tr><td>Linear Search</td><td>O(n)</td><td>No</td></tr><tr><td>Binary Search</td><td>O(log n)</td><td>Yes</td></tr></table>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'What is required for binary search to work correctly?',
            options: ['The array must be sorted', 'The array must have unique elements', 'The array must have at least 10 elements', 'The elements must be strings'],
            correct: 0,
            explanation: 'Binary search relies on the sorted order to decide which half to search. Using it on an unsorted array will give incorrect results.'
          },
          {
            question: 'What is the time complexity of binary search?',
            options: ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'],
            correct: 0,
            explanation: 'Each step eliminates half the remaining elements, so the time complexity is O(log n). For n = 1,000,000, that\'s only about 20 steps!'
          },
          {
            question: 'In binary search, if the target is GREATER than the middle element, where do we search next?',
            options: ['The right half (higher values)', 'The left half (lower values)', 'Start over from the beginning', 'The middle again'],
            correct: 0,
            explanation: 'Since the array is sorted, if the target is greater than the middle, it must be in the right half (where larger values are).'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What does binary search return?',
          type: 'predict-output',
          prompt: 'Walk through the binary search algorithm step by step.',
          code: {
            python: 'def binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n\nprint(binary_search([2, 4, 6, 8, 10], 8))',
            cpp: '// arr = {2, 4, 6, 8, 10}, target = 8\n// Step 1: mid=2, arr[2]=6 < 8, low=3\n// Step 2: mid=3, arr[3]=8 == 8, return 3',
            java: '// Same algorithm, same result'
          },
          answer: '3',
          hints: ['Start: low=0, high=4. mid=(0+4)/2=2. arr[2]=6. 6 < 8 so low=3.', 'Now: low=3, high=4. mid=(3+4)/2=3. arr[3]=8 == 8. Found at index 3!']
        }
      }
    ],

    // ── BOSS: The Array Guardian ──
    boss: {
      name: '🏰 The Array Guardian',
      description: 'The Array Guardian protects the fortress! Demonstrate your mastery of arrays and searching!',
      questions: [
        {
          question: 'What is the output?\n\narr = [10, 20, 30, 40, 50]\narr[2] = 99\nprint(arr[2] + arr[0])',
          options: ['109', '129', '99', '30'],
          correct: 0,
          explanation: 'arr[2] is updated to 99. Then 99 + arr[0] (which is 10) = 109.'
        },
        {
          question: 'You have a SORTED array of 1024 elements. What is the MAXIMUM number of comparisons binary search needs?',
          options: ['10', '1024', '512', '100'],
          correct: 0,
          explanation: 'log₂(1024) = 10. Binary search halves the search space each time: 1024 → 512 → 256 → ... → 1 (10 steps).'
        },
        {
          question: 'Which operation is SLOWEST on an array?',
          options: ['Insert at the beginning', 'Access element by index', 'Read the last element', 'Get the array length'],
          correct: 0,
          explanation: 'Inserting at the beginning requires shifting ALL existing elements one position right — O(n). The others are all O(1).'
        },
        {
          question: 'What does this code print?\n\narr = [1, 2, 3, 4, 5]\narr.pop()\narr.pop(0)\nprint(arr)',
          options: ['[2, 3, 4]', '[1, 2, 3]', '[2, 3, 4, 5]', '[1, 2, 3, 4]'],
          correct: 0,
          explanation: 'pop() removes the last element: [1,2,3,4]. pop(0) removes the first: [2,3,4].'
        },
        {
          question: 'Linear search on an unsorted array of n elements. The target is NOT in the array. How many comparisons?',
          options: ['n (must check every element)', 'n/2 (checks half)', 'log n', '1'],
          correct: 0,
          explanation: 'If the target is not in the array, linear search must check ALL n elements before concluding it\'s not there. That\'s the worst case: O(n).'
        }
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // KINGDOM 3: LINKEDLIST CASTLE
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'linkedlist-castle',
    name: '🏰 LinkedList Castle',
    icon: '🏰',
    description: 'Discover dynamic data structures that grow and shrink at will!',
    color: '#c084fc',
    levels: [
      // ── Level 1: Linked Lists ──
      {
        id: 'linked-lists',
        name: 'Linked Lists',
        icon: '🔗',
        learn: {
          slides: [
            {
              title: 'Beyond Arrays',
              content: '<p>Arrays are great, but they have limitations:</p><ul><li>Fixed size (in many languages)</li><li>Inserting/deleting at the start is slow — O(n)</li></ul><p>A <strong>Linked List</strong> solves these problems! It\'s like a <strong>treasure hunt</strong> 🗺️ — each clue (node) points to the next one.</p><ul><li>Each node contains: <strong>data</strong> + a <strong>pointer</strong> to the next node</li><li>Nodes can be <strong>anywhere in memory</strong> (not contiguous)</li><li>The first node is called the <strong>head</strong></li></ul>',
              visual: 'linkedlist'
            },
            {
              title: 'Node Structure',
              content: '<p>Each node is a simple object with two parts:</p>',
              code: {
                python: 'class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None  # Points to next node\n\n# Create nodes\nnode1 = Node(10)\nnode2 = Node(20)\nnode3 = Node(30)\n\n# Link them\nnode1.next = node2\nnode2.next = node3\n# Result: 10 → 20 → 30 → None',
                cpp: 'struct Node {\n    int data;\n    Node* next;\n    Node(int val) : data(val), next(nullptr) {}\n};\n\n// Create and link\nNode* head = new Node(10);\nhead->next = new Node(20);\nhead->next->next = new Node(30);\n// Result: 10 → 20 → 30 → NULL',
                java: 'class Node {\n    int data;\n    Node next;\n    Node(int val) {\n        data = val;\n        next = null;\n    }\n}\n\n// Create and link\nNode head = new Node(10);\nhead.next = new Node(20);\nhead.next.next = new Node(30);\n// Result: 10 → 20 → 30 → null'
              },
              visual: 'linkedlist'
            },
            {
              title: 'Array vs Linked List',
              content: '<p>When should you use each?</p><table><tr><th>Operation</th><th>Array</th><th>Linked List</th></tr><tr><td>Access by index</td><td><strong>O(1)</strong> ⚡</td><td>O(n) 🐢</td></tr><tr><td>Insert at start</td><td>O(n) 🐢</td><td><strong>O(1)</strong> ⚡</td></tr><tr><td>Insert at end</td><td>O(1) ⚡</td><td>O(n) or O(1)*</td></tr><tr><td>Delete from start</td><td>O(n) 🐢</td><td><strong>O(1)</strong> ⚡</td></tr><tr><td>Memory</td><td>Compact</td><td>Extra (pointers)</td></tr></table><p>*O(1) if you maintain a tail pointer.</p>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'What does each node in a linked list contain?',
            options: ['Data and a pointer to the next node', 'Only data', 'An index and data', 'Data and a pointer to ALL other nodes'],
            correct: 0,
            explanation: 'Each node has two parts: the data it stores and a reference (pointer) to the next node in the list.'
          },
          {
            question: 'What is the main advantage of a linked list over an array?',
            options: ['Fast insertion/deletion at the beginning', 'Faster access by index', 'Uses less memory', 'Automatically sorts data'],
            correct: 0,
            explanation: 'Linked lists can insert/delete at the head in O(1) — just update a pointer. Arrays need to shift all elements for this.'
          },
          {
            question: 'What does the last node in a linked list point to?',
            options: ['null/None (nothing)', 'The first node', 'Itself', 'The middle node'],
            correct: 0,
            explanation: 'The last node\'s "next" pointer is null (or None in Python), indicating the end of the list.'
          }
        ],
        code: {
          title: 'Choose the Correct Answer',
          description: 'What is the time complexity of accessing the 5th element in a linked list?',
          type: 'multiple-choice',
          prompt: 'Think about how you get to the 5th node — can you jump directly to it?',
          code: {
            python: '# To access the 5th element:\ncurrent = head\nfor i in range(4):  # Move 4 times\n    current = current.next\nprint(current.data)',
            cpp: '// Same traversal in C++\nNode* current = head;\nfor (int i = 0; i < 4; i++)\n    current = current->next;',
            java: '// Same traversal in Java\nNode current = head;\nfor (int i = 0; i < 4; i++)\n    current = current.next;'
          },
          options: ['O(n) — must traverse from head', 'O(1) — direct access', 'O(log n)', 'O(n²)'],
          correctOption: 0,
          answer: 'O(n)',
          hints: ['Unlike arrays, you can\'t jump directly to index 5.', 'You must follow the chain: head → node1 → node2 → node3 → node4.']
        }
      },

      // ── Level 2: Stacks ──
      {
        id: 'stacks',
        name: 'Stacks',
        icon: '📚',
        learn: {
          slides: [
            {
              title: 'LIFO — Last In, First Out',
              content: '<p>A <strong>Stack</strong> is like a stack of plates 🍽️:</p><ul><li>You can only add a plate on <strong>top</strong> (push)</li><li>You can only remove the plate on <strong>top</strong> (pop)</li><li>You can peek at the top plate without removing it</li></ul><p>This is called <strong>LIFO</strong> — the Last item In is the First item Out!</p>',
              visual: 'stack'
            },
            {
              title: 'Stack Operations',
              content: '<p>Three core operations — all O(1)!</p>',
              code: {
                python: 'stack = []\n\n# Push (add to top)\nstack.append(10)\nstack.append(20)\nstack.append(30)\nprint(stack)  # [10, 20, 30]\n\n# Pop (remove from top)\ntop = stack.pop()\nprint(top)    # 30\nprint(stack)  # [10, 20]\n\n# Peek (look at top)\nprint(stack[-1])  # 20',
                cpp: '#include <stack>\nstack<int> s;\n\ns.push(10);\ns.push(20);\ns.push(30);\n\ncout << s.top();  // 30 (peek)\ns.pop();          // removes 30\ncout << s.top();  // 20',
                java: 'Stack<Integer> stack = new Stack<>();\n\nstack.push(10);\nstack.push(20);\nstack.push(30);\n\nSystem.out.println(stack.peek());  // 30\nstack.pop();  // removes 30\nSystem.out.println(stack.peek());  // 20'
              },
              visual: 'stack'
            },
            {
              title: 'Real-World Uses',
              content: '<p>Stacks are everywhere in computing:</p><ul><li><strong>Undo button</strong> (Ctrl+Z) — each action is pushed, undo pops the last one</li><li><strong>Browser Back button</strong> — pages are pushed as you navigate, back pops the last page</li><li><strong>Function call stack</strong> — when functions call other functions</li><li><strong>Expression evaluation</strong> — checking balanced parentheses</li></ul>',
              visual: 'stack'
            }
          ]
        },
        quiz: [
          {
            question: 'What does LIFO stand for?',
            options: ['Last In, First Out', 'Last In, Final Output', 'Linear In, First Out', 'Least Important, First Out'],
            correct: 0,
            explanation: 'LIFO means Last In, First Out — the most recently added element is the first one to be removed.'
          },
          {
            question: 'You push A, B, C onto a stack (in that order). What does pop() return?',
            options: ['C', 'A', 'B', 'Error'],
            correct: 0,
            explanation: 'C was pushed last (Last In), so it\'s the first to be popped (First Out). The stack order after pushes is bottom→top: A, B, C.'
          },
          {
            question: 'Which of these is NOT a typical use of a stack?',
            options: ['Sorting an array', 'Undo/Redo functionality', 'Checking balanced parentheses', 'Function call management'],
            correct: 0,
            explanation: 'Stacks are not typically used for sorting. They\'re perfect for undo/redo, balanced parentheses, and tracking function calls.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What does this program print?',
          type: 'predict-output',
          prompt: 'Track what gets pushed and popped from the stack.',
          code: {
            python: 'stack = []\nstack.append(1)\nstack.append(2)\nstack.append(3)\nstack.pop()\nstack.append(4)\nprint(stack.pop())',
            cpp: '// Push 1, 2, 3. Pop (removes 3). Push 4.\n// Stack is now: [1, 2, 4]\n// Pop again — what comes off?',
            java: '// Same logic as Python version'
          },
          answer: '4',
          hints: ['After push 1,2,3 and pop: stack is [1, 2].', 'Then push 4: stack is [1, 2, 4]. pop() returns the top: 4.']
        }
      },

      // ── Level 3: Queues ──
      {
        id: 'queues',
        name: 'Queues',
        icon: '🚶',
        learn: {
          slides: [
            {
              title: 'FIFO — First In, First Out',
              content: '<p>A <strong>Queue</strong> is like a line at a store 🏪:</p><ul><li>New people join at the <strong>back</strong> (enqueue)</li><li>People leave from the <strong>front</strong> (dequeue)</li><li>First person in line is the first to be served</li></ul><p>This is called <strong>FIFO</strong> — First In, First Out!</p>',
              visual: 'queue'
            },
            {
              title: 'Queue Operations',
              content: '<p>Two core operations:</p>',
              code: {
                python: 'from collections import deque\n\nqueue = deque()\n\n# Enqueue (add to back)\nqueue.append(10)\nqueue.append(20)\nqueue.append(30)\nprint(list(queue))  # [10, 20, 30]\n\n# Dequeue (remove from front)\nfront = queue.popleft()\nprint(front)        # 10\nprint(list(queue))  # [20, 30]',
                cpp: '#include <queue>\nqueue<int> q;\n\nq.push(10);  // enqueue\nq.push(20);\nq.push(30);\n\ncout << q.front();  // 10 (peek front)\nq.pop();            // dequeue 10\ncout << q.front();  // 20',
                java: 'Queue<Integer> queue = new LinkedList<>();\n\nqueue.add(10);   // enqueue\nqueue.add(20);\nqueue.add(30);\n\nSystem.out.println(queue.peek());    // 10\nSystem.out.println(queue.poll());    // 10 (dequeue)\nSystem.out.println(queue.peek());    // 20'
              },
              visual: 'queue'
            },
            {
              title: 'Stack vs Queue',
              content: '<p>They\'re opposites in how they operate:</p><table><tr><th></th><th>Stack (LIFO)</th><th>Queue (FIFO)</th></tr><tr><td>Add</td><td>Push (top)</td><td>Enqueue (back)</td></tr><tr><td>Remove</td><td>Pop (top)</td><td>Dequeue (front)</td></tr><tr><td>Analogy</td><td>Stack of plates</td><td>Line at a store</td></tr><tr><td>Use case</td><td>Undo, recursion</td><td>Print queue, BFS</td></tr></table>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'What does FIFO stand for?',
            options: ['First In, First Out', 'First In, Final Output', 'Fast In, Fast Out', 'First Input, First Output'],
            correct: 0,
            explanation: 'FIFO means First In, First Out — the first element added to the queue is the first one removed, like a real-world line.'
          },
          {
            question: 'You enqueue A, B, C into a queue. What does dequeue return?',
            options: ['A', 'C', 'B', 'Error'],
            correct: 0,
            explanation: 'A was enqueued first (First In), so it\'s the first to be dequeued (First Out).'
          },
          {
            question: 'Which data structure would you use for a printer that processes jobs in order received?',
            options: ['Queue', 'Stack', 'Array', 'Linked List'],
            correct: 0,
            explanation: 'A print queue processes jobs in the order they were submitted — FIFO, which is exactly what a Queue does.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What does this program print?',
          type: 'predict-output',
          prompt: 'Remember: queues remove from the FRONT.',
          code: {
            python: 'from collections import deque\nq = deque()\nq.append(1)\nq.append(2)\nq.append(3)\nq.popleft()\nq.append(4)\nprint(q.popleft())',
            cpp: '// Enqueue 1, 2, 3. Dequeue (1 leaves).\n// Enqueue 4. Queue: [2, 3, 4]\n// Dequeue again — who\'s at the front?',
            java: '// Same logic'
          },
          answer: '2',
          hints: ['After enqueue 1,2,3: front→[1, 2, 3]←back', 'After popleft: front→[2, 3]←back. After append 4: [2, 3, 4]. popleft gives 2.']
        }
      },

      // ── Level 4: Hash Tables ──
      {
        id: 'hash-tables',
        name: 'Hash Tables',
        icon: '#️⃣',
        learn: {
          slides: [
            {
              title: 'Key-Value Pairs',
              content: '<p>A <strong>Hash Table</strong> (dictionary/map) stores data as <strong>key-value pairs</strong>.</p><p>Think of a real dictionary 📖: you look up a <strong>word</strong> (key) and find its <strong>definition</strong> (value).</p><ul><li>Keys must be unique</li><li>Looking up a value by its key is incredibly fast — <strong>O(1) on average!</strong></li><li>Much faster than searching through an array</li></ul>',
              visual: 'hashtable'
            },
            {
              title: 'Using Hash Tables',
              content: '<p>Hash tables are one of the most useful data structures:</p>',
              code: {
                python: '# Python dictionary\nplayer = {\n    "name": "Hero",\n    "hp": 100,\n    "level": 5\n}\n\n# Access by key - O(1)\nprint(player["name"])   # Hero\nprint(player["hp"])     # 100\n\n# Add/update\nplayer["xp"] = 250\nplayer["hp"] = 80\n\n# Check if key exists\nprint("name" in player)  # True',
                cpp: '#include <unordered_map>\nunordered_map<string, int> player;\n\nplayer["hp"] = 100;\nplayer["level"] = 5;\nplayer["xp"] = 250;\n\ncout << player["hp"];     // 100\ncout << player.count("hp");  // 1 (exists)',
                java: 'HashMap<String, Integer> player = new HashMap<>();\n\nplayer.put("hp", 100);\nplayer.put("level", 5);\nplayer.put("xp", 250);\n\nSystem.out.println(player.get("hp"));  // 100\nSystem.out.println(player.containsKey("hp"));  // true'
              },
              visual: 'hashtable'
            },
            {
              title: 'How Hash Tables Work',
              content: '<p>Under the hood, hash tables use a <strong>hash function</strong>:</p><ol><li>The key is passed through a hash function → produces an index</li><li>The value is stored at that index in an internal array</li><li>To retrieve: hash the key again → go directly to the index</li></ol><p><strong>Collision</strong>: When two keys hash to the same index. Solutions:</p><ul><li><strong>Chaining</strong>: Store multiple items at the same index (linked list)</li><li><strong>Open addressing</strong>: Find the next open slot</li></ul>',
              visual: 'hashtable'
            }
          ]
        },
        quiz: [
          {
            question: 'What is the average time complexity of looking up a value in a hash table?',
            options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
            correct: 0,
            explanation: 'Hash tables provide O(1) average lookup time by using a hash function to compute the exact location of data.'
          },
          {
            question: 'What is a "collision" in a hash table?',
            options: ['Two different keys hash to the same index', 'Two values are identical', 'The hash table is full', 'A key is deleted'],
            correct: 0,
            explanation: 'A collision occurs when the hash function maps two different keys to the same array index. This is handled by chaining or open addressing.'
          },
          {
            question: 'In Python, how do you check if a key "age" exists in a dictionary d?',
            options: ['"age" in d', 'd.has("age")', 'd.exists("age")', 'd["age"] != null'],
            correct: 0,
            explanation: 'The "in" operator checks if a key exists in a Python dictionary. It returns True or False.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What does this program print?',
          type: 'predict-output',
          prompt: 'Track the dictionary operations carefully.',
          code: {
            python: 'scores = {"alice": 90, "bob": 85}\nscores["charlie"] = 95\nscores["bob"] = 88\nprint(scores["bob"])',
            cpp: '// unordered_map equivalent\n// Set alice=90, bob=85. Add charlie=95. Update bob=88.\n// What is bob\'s score now?',
            java: '// HashMap equivalent\n// Same logic'
          },
          answer: '88',
          hints: ['bob starts at 85, but gets updated.', 'scores["bob"] = 88 overwrites the old value. The final value is 88.']
        }
      }
    ],

    // ── BOSS: The Castle Keeper ──
    boss: {
      name: '🏰 The Castle Keeper',
      description: 'The Castle Keeper guards the gates! Show your mastery of linked structures and abstract data types!',
      questions: [
        {
          question: 'You push 1, 2, 3 onto a stack, then pop twice, then push 4. What\'s on top?',
          options: ['4', '1', '3', '2'],
          correct: 0,
          explanation: 'Push 1,2,3 → stack: [1,2,3]. Pop twice → removes 3, then 2 → stack: [1]. Push 4 → stack: [1,4]. Top = 4.'
        },
        {
          question: 'What advantage does a linked list have over an array for a task queue?',
          options: ['O(1) removal from the front', 'Faster access by index', 'Less memory usage', 'Automatic sorting'],
          correct: 0,
          explanation: 'Removing from the front of a linked list is O(1) — just update the head pointer. Arrays need O(n) to shift elements.'
        },
        {
          question: 'A hash table has 10 buckets. Keys "cat" and "dog" both hash to index 3. What happens?',
          options: ['A collision occurs and both are stored at index 3', 'An error is thrown', 'The second key overwrites the first', 'The hash table automatically resizes'],
          correct: 0,
          explanation: 'This is a collision. Both keys are stored at index 3, typically using chaining (a linked list at that index).'
        },
        {
          question: 'You enqueue A, B, C, D. Then dequeue twice. What is at the front?',
          options: ['C', 'A', 'B', 'D'],
          correct: 0,
          explanation: 'Queue: [A, B, C, D]. Dequeue A, then B. Remaining: [C, D]. Front = C.'
        },
        {
          question: 'Which data structure would be BEST for checking if parentheses are balanced in "(())()"?',
          options: ['Stack', 'Queue', 'Hash Table', 'Array'],
          correct: 0,
          explanation: 'Push open parens onto a stack. When you see a close paren, pop and check it matches. If the stack is empty at the end, they\'re balanced!'
        }
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // KINGDOM 4: TREE OF WISDOM
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'tree-of-wisdom',
    name: '🌲 Tree of Wisdom',
    icon: '🌲',
    description: 'Climb the tree of knowledge and explore hierarchical data!',
    color: '#fbbf24',
    levels: [
      // ── Level 1: Binary Trees ──
      {
        id: 'binary-trees',
        name: 'Binary Trees',
        icon: '🌳',
        learn: {
          slides: [
            {
              title: 'Trees — Hierarchical Data',
              content: '<p>A <strong>Tree</strong> is a hierarchical data structure — like a family tree 👨‍👩‍👧‍👦 or a file system.</p><p>A <strong>Binary Tree</strong> means each node has at most <strong>2 children</strong> (left and right).</p><ul><li><strong>Root</strong>: The topmost node (no parent)</li><li><strong>Parent</strong>: A node with children below it</li><li><strong>Child</strong>: A node connected below a parent</li><li><strong>Leaf</strong>: A node with no children</li><li><strong>Height</strong>: Length of the longest path from root to a leaf</li></ul>',
              visual: 'tree'
            },
            {
              title: 'Binary Tree Structure',
              content: '<p>Each node has: <strong>data</strong>, a <strong>left child</strong>, and a <strong>right child</strong>.</p>',
              code: {
                python: 'class TreeNode:\n    def __init__(self, val):\n        self.val = val\n        self.left = None\n        self.right = None\n\n# Build a tree:\n#       1\n#      / \\\n#     2   3\n#    / \\\n#   4   5\n\nroot = TreeNode(1)\nroot.left = TreeNode(2)\nroot.right = TreeNode(3)\nroot.left.left = TreeNode(4)\nroot.left.right = TreeNode(5)',
                cpp: 'struct TreeNode {\n    int val;\n    TreeNode* left;\n    TreeNode* right;\n    TreeNode(int v) : val(v), left(nullptr), right(nullptr) {}\n};\n\nTreeNode* root = new TreeNode(1);\nroot->left = new TreeNode(2);\nroot->right = new TreeNode(3);\nroot->left->left = new TreeNode(4);\nroot->left->right = new TreeNode(5);',
                java: 'class TreeNode {\n    int val;\n    TreeNode left, right;\n    TreeNode(int v) {\n        val = v;\n        left = right = null;\n    }\n}\n\nTreeNode root = new TreeNode(1);\nroot.left = new TreeNode(2);\nroot.right = new TreeNode(3);\nroot.left.left = new TreeNode(4);\nroot.left.right = new TreeNode(5);'
              },
              visual: 'tree'
            },
            {
              title: 'Tree Properties',
              content: '<p>Important properties of binary trees:</p><ul><li>A tree with <strong>n</strong> nodes has exactly <strong>n-1 edges</strong></li><li>Maximum nodes at level k = <strong>2^k</strong></li><li>A <strong>full binary tree</strong>: every node has 0 or 2 children</li><li>A <strong>complete binary tree</strong>: all levels filled except possibly the last</li><li>A <strong>perfect binary tree</strong>: all levels completely filled</li></ul>',
              visual: 'tree'
            }
          ]
        },
        quiz: [
          {
            question: 'In a binary tree, what is the maximum number of children a node can have?',
            options: ['2', '1', '3', 'Unlimited'],
            correct: 0,
            explanation: 'A binary tree means "two" — each node can have at most 2 children: a left child and a right child.'
          },
          {
            question: 'What is a "leaf" node?',
            options: ['A node with no children', 'The root node', 'A node with two children', 'The last node added'],
            correct: 0,
            explanation: 'A leaf is a node at the end of a branch — it has no left or right children.'
          },
          {
            question: 'A binary tree has 7 nodes. How many edges does it have?',
            options: ['6', '7', '8', '14'],
            correct: 0,
            explanation: 'A tree with n nodes always has exactly n-1 edges. So 7 nodes = 6 edges.'
          }
        ],
        code: {
          title: 'Choose the Correct Answer',
          description: 'Given this tree, what is the height?',
          type: 'multiple-choice',
          prompt: 'Height = number of edges on the longest path from root to leaf.',
          code: {
            python: '#       1        (level 0)\n#      / \\\n#     2   3      (level 1)\n#    /\n#   4            (level 2)\n# Height = longest path from root to leaf',
            cpp: '// Same tree structure\n//       1\n//      / \\\\\n//     2   3\n//    /\n//   4',
            java: '// Same tree structure'
          },
          options: ['2', '3', '1', '4'],
          correctOption: 0,
          answer: '2',
          hints: ['The longest path is: 1 → 2 → 4', 'Count the edges: 1→2 (edge 1), 2→4 (edge 2). Height = 2.']
        }
      },

      // ── Level 2: Tree Traversals ──
      {
        id: 'tree-traversals',
        name: 'Tree Traversals',
        icon: '🚶',
        learn: {
          slides: [
            {
              title: 'Visiting Every Node',
              content: '<p>How do you visit every node in a tree? There are three main strategies:</p><ul><li><strong>Inorder</strong> (Left → Root → Right): Visit left subtree, then root, then right subtree</li><li><strong>Preorder</strong> (Root → Left → Right): Visit root first, then left, then right</li><li><strong>Postorder</strong> (Left → Right → Root): Visit left, then right, then root last</li></ul><p>Each gives a different order of nodes!</p>',
              visual: 'tree'
            },
            {
              title: 'Traversal Example',
              content: '<p>For this tree:</p><pre>    1\n   / \\\n  2   3\n / \\\n4   5</pre><ul><li><strong>Inorder</strong>: 4, 2, 5, 1, 3</li><li><strong>Preorder</strong>: 1, 2, 4, 5, 3</li><li><strong>Postorder</strong>: 4, 5, 2, 3, 1</li></ul>',
              code: {
                python: 'def inorder(node):\n    if node is None:\n        return\n    inorder(node.left)   # Left\n    print(node.val)      # Root\n    inorder(node.right)  # Right\n\ndef preorder(node):\n    if node is None:\n        return\n    print(node.val)       # Root\n    preorder(node.left)   # Left\n    preorder(node.right)  # Right\n\n# Inorder output: 4, 2, 5, 1, 3',
                cpp: 'void inorder(TreeNode* node) {\n    if (!node) return;\n    inorder(node->left);\n    cout << node->val << " ";\n    inorder(node->right);\n}\n\nvoid preorder(TreeNode* node) {\n    if (!node) return;\n    cout << node->val << " ";\n    preorder(node->left);\n    preorder(node->right);\n}',
                java: 'void inorder(TreeNode node) {\n    if (node == null) return;\n    inorder(node.left);\n    System.out.print(node.val + " ");\n    inorder(node.right);\n}\n\nvoid preorder(TreeNode node) {\n    if (node == null) return;\n    System.out.print(node.val + " ");\n    preorder(node.left);\n    preorder(node.right);\n}'
              },
              visual: 'tree'
            },
            {
              title: 'When to Use Each?',
              content: '<p>Each traversal has its special uses:</p><ul><li><strong>Inorder</strong>: On a BST, gives nodes in <strong>sorted order</strong>! 📈</li><li><strong>Preorder</strong>: Used to <strong>copy</strong> a tree or serialize it</li><li><strong>Postorder</strong>: Used to <strong>delete</strong> a tree (delete children before parent)</li></ul><p>All three traversals have <strong>O(n)</strong> time complexity — they visit every node exactly once.</p>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'What is the order of Inorder traversal?',
            options: ['Left, Root, Right', 'Root, Left, Right', 'Left, Right, Root', 'Right, Root, Left'],
            correct: 0,
            explanation: 'Inorder goes: Left subtree → Root → Right subtree. Think "in" — root is IN the middle.'
          },
          {
            question: 'For this tree:\n    A\n   / \\\n  B   C\n\nWhat is the preorder traversal?',
            options: ['A, B, C', 'B, A, C', 'B, C, A', 'C, B, A'],
            correct: 0,
            explanation: 'Preorder visits Root first (A), then Left (B), then Right (C) = A, B, C.'
          },
          {
            question: 'Which traversal gives sorted output on a Binary Search Tree?',
            options: ['Inorder', 'Preorder', 'Postorder', 'Level-order'],
            correct: 0,
            explanation: 'Inorder traversal on a BST visits nodes in ascending sorted order because it goes Left → Root → Right, following the BST property.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What is the inorder traversal of this tree?',
          type: 'predict-output',
          prompt: 'Follow Left → Root → Right for each subtree.',
          code: {
            python: '#     10\n#    /  \\\n#   5   15\n#  / \\\n# 3   7\n# Inorder: Left→Root→Right\n# Start at 10, go left to 5, go left to 3\n# 3 (no children) → up to 5 → right to 7\n# → up to 10 → right to 15',
            cpp: '// Same tree, same traversal logic',
            java: '// Same tree, same traversal logic'
          },
          answer: '3 5 7 10 15',
          hints: ['Start at root (10). Go left to subtree (5). Go left again to 3.', '3 has no children → print 3. Back to 5 → print 5. Right to 7 → print 7. Back to 10 → print 10. Right to 15 → print 15.']
        }
      },

      // ── Level 3: Binary Search Trees ──
      {
        id: 'bst',
        name: 'Binary Search Trees',
        icon: '🔍',
        learn: {
          slides: [
            {
              title: 'The BST Property',
              content: '<p>A <strong>Binary Search Tree (BST)</strong> is a binary tree with a special rule:</p><ul><li>Left child\'s value is <strong>less than</strong> the parent</li><li>Right child\'s value is <strong>greater than</strong> the parent</li><li>This applies to <strong>every node</strong> in the tree</li></ul><p>This ordering makes searching incredibly efficient — like a built-in binary search!</p>',
              visual: 'tree'
            },
            {
              title: 'BST Search',
              content: '<p>To search a BST, start at the root and go left or right:</p>',
              code: {
                python: 'def search_bst(root, target):\n    if root is None:\n        return False\n    if target == root.val:\n        return True\n    elif target < root.val:\n        return search_bst(root.left, target)  # Go left\n    else:\n        return search_bst(root.right, target) # Go right\n\n#     8\n#    / \\\n#   3  10\n#  / \\    \\\n# 1   6   14\n# Search for 6: 8→3→6 ✓ (3 steps!)',
                cpp: 'bool searchBST(TreeNode* root, int target) {\n    if (!root) return false;\n    if (target == root->val) return true;\n    if (target < root->val)\n        return searchBST(root->left, target);\n    return searchBST(root->right, target);\n}',
                java: 'boolean searchBST(TreeNode root, int target) {\n    if (root == null) return false;\n    if (target == root.val) return true;\n    if (target < root.val)\n        return searchBST(root.left, target);\n    return searchBST(root.right, target);\n}'
              },
              visual: 'tree'
            },
            {
              title: 'BST Performance',
              content: '<p>BST operations (search, insert, delete):</p><ul><li><strong>Average case: O(log n)</strong> — eliminates half the tree each step!</li><li><strong>Worst case: O(n)</strong> — if the tree is unbalanced (like a linked list)</li></ul><p>To avoid the worst case, use <strong>balanced BSTs</strong> like AVL trees or Red-Black trees.</p><p>Remember: Inorder traversal of a BST gives elements in <strong>sorted order</strong>!</p>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'In a BST, where is the SMALLEST value?',
            options: ['The leftmost node', 'The root', 'The rightmost node', 'Any leaf node'],
            correct: 0,
            explanation: 'By the BST property, smaller values always go left. So the smallest value is at the leftmost node — keep going left until you can\'t anymore.'
          },
          {
            question: 'You insert 5, 3, 7, 1, 4 into an empty BST (in that order). What is the root?',
            options: ['5', '1', '7', '4'],
            correct: 0,
            explanation: 'The first inserted value becomes the root. So 5 is the root. Then 3 goes left of 5, 7 goes right of 5, etc.'
          },
          {
            question: 'What is the average time complexity of search in a BST?',
            options: ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'],
            correct: 0,
            explanation: 'On average (balanced tree), each comparison eliminates half the remaining nodes, giving O(log n) — similar to binary search!'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'Insert 5, 3, 7, 2, 4 into a BST. What is the inorder traversal?',
          type: 'predict-output',
          prompt: 'Build the tree step by step, then do inorder (Left → Root → Right).',
          code: {
            python: '# Insert order: 5, 3, 7, 2, 4\n#\n# Step 1: 5 (root)\n# Step 2: 3 < 5, go left\n#       5\n#      /\n#     3\n# Step 3: 7 > 5, go right\n#       5\n#      / \\\n#     3   7\n# Step 4: 2 < 5 < 3, go left-left\n# Step 5: 4 < 5 > 3, go left-right\n#       5\n#      / \\\n#     3   7\n#    / \\\n#   2   4\n# Inorder: ?',
            cpp: '// Same tree built from same insertions',
            java: '// Same tree built from same insertions'
          },
          answer: '2 3 4 5 7',
          hints: ['Inorder on a BST gives sorted output!', 'The values in ascending order: 2, 3, 4, 5, 7.']
        }
      },

      // ── Level 4: Heaps ──
      {
        id: 'heaps',
        name: 'Heaps & Priority Queues',
        icon: '⛰️',
        learn: {
          slides: [
            {
              title: 'The Heap Property',
              content: '<p>A <strong>Heap</strong> is a special complete binary tree:</p><ul><li><strong>Max-Heap</strong>: Every parent is <strong>greater than or equal to</strong> its children (biggest on top!)</li><li><strong>Min-Heap</strong>: Every parent is <strong>smaller than or equal to</strong> its children (smallest on top!)</li></ul><p>The root always holds the maximum (or minimum) value. This makes heaps perfect for <strong>Priority Queues</strong> — always serve the highest priority first!</p>',
              visual: 'tree'
            },
            {
              title: 'Heap Operations',
              content: '<p>Key operations:</p>',
              code: {
                python: 'import heapq\n\n# Python heapq is a MIN-heap\nheap = []\nheapq.heappush(heap, 30)\nheapq.heappush(heap, 10)\nheapq.heappush(heap, 20)\n\nprint(heap[0])         # 10 (minimum!)\n\nmin_val = heapq.heappop(heap)  # Removes 10\nprint(min_val)         # 10\nprint(heap[0])         # 20 (new minimum)',
                cpp: '#include <queue>\n// C++ priority_queue is a MAX-heap by default\npriority_queue<int> maxHeap;\nmaxHeap.push(30);\nmaxHeap.push(10);\nmaxHeap.push(20);\n\ncout << maxHeap.top();  // 30 (maximum)\nmaxHeap.pop();          // removes 30',
                java: '// Java PriorityQueue is a MIN-heap\nPriorityQueue<Integer> minHeap = new PriorityQueue<>();\nminHeap.add(30);\nminHeap.add(10);\nminHeap.add(20);\n\nSystem.out.println(minHeap.peek());  // 10\nminHeap.poll();  // removes 10'
              },
              visual: 'tree'
            },
            {
              title: 'Heap Time Complexity',
              content: '<p>Heaps are stored as arrays internally, but visualized as trees:</p><ul><li><strong>Insert</strong>: O(log n) — add at bottom, "bubble up"</li><li><strong>Remove min/max</strong>: O(log n) — remove root, "sift down"</li><li><strong>Get min/max</strong>: O(1) — just look at the root!</li></ul><p><strong>Use cases</strong>:</p><ul><li>Priority Queue (hospital ER, task scheduling)</li><li>Heap Sort: O(n log n) sorting algorithm</li><li>Finding k-th largest/smallest element</li></ul>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'In a max-heap, where is the largest element?',
            options: ['At the root (top)', 'At a leaf (bottom)', 'In the middle', 'It could be anywhere'],
            correct: 0,
            explanation: 'By the max-heap property, every parent ≥ children. So the root (top) is the largest element in the entire heap.'
          },
          {
            question: 'What is the time complexity of getting the minimum from a min-heap?',
            options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
            correct: 0,
            explanation: 'The minimum is always at the root of a min-heap. Accessing the root is O(1) — constant time!'
          },
          {
            question: 'Which data structure would be BEST for always processing the highest-priority task first?',
            options: ['Heap / Priority Queue', 'Stack', 'Regular Queue', 'Array'],
            correct: 0,
            explanation: 'A heap-based priority queue always gives you the highest (or lowest) priority item first in O(1), and maintains the order in O(log n) on insert.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What does this program print?',
          type: 'predict-output',
          prompt: 'heapq in Python is a min-heap — the smallest element is always at index 0.',
          code: {
            python: 'import heapq\n\nheap = []\nheapq.heappush(heap, 50)\nheapq.heappush(heap, 10)\nheapq.heappush(heap, 30)\n\nprint(heapq.heappop(heap))',
            cpp: '// In C++ with min priority_queue:\n// priority_queue<int, vector<int>, greater<int>> minH;\n// Push 50, 10, 30. Top = 10. Pop returns 10.',
            java: '// PriorityQueue (min-heap):\n// Add 50, 10, 30. Poll returns 10.'
          },
          answer: '10',
          hints: ['heapq is a min-heap: the smallest value is always popped first.', 'We pushed 50, 10, 30. The minimum is 10.']
        }
      }
    ],

    // ── BOSS: The Ancient Tree Spirit ──
    boss: {
      name: '🌲 The Ancient Tree Spirit',
      description: 'The Ancient Tree Spirit guards the final wisdom! Prove you understand trees and their powers!',
      questions: [
        {
          question: 'For this BST, what is the postorder traversal?\n    10\n   /  \\\n  5   15\n / \\\n2   7',
          options: ['2, 7, 5, 15, 10', '10, 5, 2, 7, 15', '2, 5, 7, 10, 15', '15, 7, 5, 2, 10'],
          correct: 0,
          explanation: 'Postorder: Left → Right → Root. Left of 5: 2, Right of 5: 7, then 5. Right of 10: 15, then 10. Result: 2, 7, 5, 15, 10.'
        },
        {
          question: 'You insert [10, 5, 15, 3, 7, 12, 20] into an empty BST. What is the height of the tree?',
          options: ['2', '3', '1', '6'],
          correct: 0,
          explanation: 'The tree is well-balanced: root 10, level 1: [5,15], level 2: [3,7,12,20]. Height = 2 (longest path has 2 edges).'
        },
        {
          question: 'What is the difference between a heap and a BST?',
          options: ['BST has ordering between left and right; heap only has parent-child ordering', 'They are the same thing', 'Heaps use more memory', 'BSTs are always balanced'],
          correct: 0,
          explanation: 'In a BST, left < parent < right. In a heap, parent > children (max-heap) but no ordering between siblings.'
        },
        {
          question: 'A complete binary tree has 15 nodes. How many are leaf nodes?',
          options: ['8', '7', '4', '15'],
          correct: 0,
          explanation: 'A complete binary tree with 15 nodes has 4 levels (0-3). The last level has 8 leaves. Formula: (n+1)/2 for a perfect binary tree.'
        },
        {
          question: 'You push 20, 5, 15, 10, 25 into a min-heap. What are the first TWO elements popped?',
          options: ['5, then 10', '5, then 15', '20, then 5', '25, then 20'],
          correct: 0,
          explanation: 'Min-heap always pops the smallest: first pop is 5, then the next smallest is 10.'
        }
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // KINGDOM 5: DRAGON'S ALGORITHM LAIR
  // ═══════════════════════════════════════════════════════════════
  {
    id: 'dragon-lair',
    name: '🐉 Dragon\'s Algorithm Lair',
    icon: '🐉',
    description: 'Face the ultimate challenge — master the most powerful algorithms!',
    color: '#f87171',
    levels: [
      // ── Level 1: Bubble Sort ──
      {
        id: 'bubble-sort',
        name: 'Bubble Sort',
        icon: '🫧',
        learn: {
          slides: [
            {
              title: 'The Simplest Sort',
              content: '<p><strong>Bubble Sort</strong> is the simplest sorting algorithm — perfect for learning!</p><p>It works by repeatedly <strong>comparing adjacent pairs</strong> and <strong>swapping</strong> them if they\'re in the wrong order.</p><p>The largest element "bubbles up" to the end after each pass 🫧, like air bubbles rising in water.</p>',
              visual: 'sorting'
            },
            {
              title: 'Step by Step',
              content: '<p>Sort [5, 3, 8, 1]:</p><ol><li><strong>Pass 1</strong>: Compare 5,3 → swap → [3,5,8,1]. Compare 5,8 → ok. Compare 8,1 → swap → [3,5,1,8]. 8 is in place!</li><li><strong>Pass 2</strong>: Compare 3,5 → ok. Compare 5,1 → swap → [3,1,5,8]. 5 is in place!</li><li><strong>Pass 3</strong>: Compare 3,1 → swap → [1,3,5,8]. Done! ✅</li></ol>',
              code: {
                python: 'def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n    return arr\n\nprint(bubble_sort([5, 3, 8, 1]))\n# [1, 3, 5, 8]',
                cpp: 'void bubbleSort(int arr[], int n) {\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n-i-1; j++) {\n            if (arr[j] > arr[j+1]) {\n                swap(arr[j], arr[j+1]);\n            }\n        }\n    }\n}',
                java: 'void bubbleSort(int[] arr) {\n    int n = arr.length;\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < n-i-1; j++) {\n            if (arr[j] > arr[j+1]) {\n                int temp = arr[j];\n                arr[j] = arr[j+1];\n                arr[j+1] = temp;\n            }\n        }\n    }\n}'
              },
              visual: 'sorting'
            },
            {
              title: 'Time Complexity',
              content: '<p><strong>Time Complexity: O(n²)</strong></p><ul><li>Two nested loops = quadratic time</li><li>For 1000 elements: up to 1,000,000 comparisons!</li><li>Not practical for large datasets</li></ul><p>But it\'s great for learning! And it has one nice property: it can detect if an array is <strong>already sorted</strong> in O(n) with an optimization.</p>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'How does Bubble Sort work?',
            options: ['Compares adjacent elements and swaps if out of order', 'Finds the minimum and puts it first', 'Splits the array in half and sorts each half', 'Uses a hash table to sort'],
            correct: 0,
            explanation: 'Bubble Sort repeatedly walks through the array, comparing each pair of adjacent elements and swapping them if the left one is bigger.'
          },
          {
            question: 'What is the time complexity of Bubble Sort?',
            options: ['O(n²)', 'O(n)', 'O(n log n)', 'O(log n)'],
            correct: 0,
            explanation: 'Bubble Sort has two nested loops, each running up to n times, giving O(n²) time complexity.'
          },
          {
            question: 'After the FIRST complete pass of Bubble Sort on [4, 2, 7, 1], where is the largest element?',
            options: ['At the end (rightmost position)', 'At the beginning', 'In the middle', 'It doesn\'t move'],
            correct: 0,
            explanation: 'After one pass, the largest element "bubbles" to the last position. So 7 will be at the end after pass 1.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What does the array look like after ONE pass of Bubble Sort?',
          type: 'predict-output',
          prompt: 'Compare adjacent pairs left to right: swap if left > right.',
          code: {
            python: '# One pass of Bubble Sort on [4, 2, 7, 1]\n# Compare 4,2 → swap → [2, 4, 7, 1]\n# Compare 4,7 → ok   → [2, 4, 7, 1]\n# Compare 7,1 → swap → [2, 4, 1, 7]\n# After 1 pass:',
            cpp: '// Same pass logic:\n// [4,2,7,1] → [2,4,7,1] → [2,4,7,1] → [2,4,1,7]',
            java: '// Same logic'
          },
          answer: '[2, 4, 1, 7]',
          hints: ['Walk left to right, swapping neighbors when left > right.', 'Step 1: 4>2 swap → [2,4,7,1]. Step 2: 4<7 ok. Step 3: 7>1 swap → [2,4,1,7].']
        }
      },

      // ── Level 2: Merge Sort ──
      {
        id: 'merge-sort',
        name: 'Merge Sort',
        icon: '✂️',
        learn: {
          slides: [
            {
              title: 'Divide and Conquer',
              content: '<p><strong>Merge Sort</strong> uses a powerful strategy: <strong>Divide and Conquer</strong>!</p><ol><li><strong>Divide</strong>: Split the array in half</li><li><strong>Conquer</strong>: Recursively sort each half</li><li><strong>Combine</strong>: Merge the two sorted halves back together</li></ol><p>It\'s like organizing two sorted piles of cards into one sorted pile — easy!</p>',
              visual: 'sorting'
            },
            {
              title: 'The Merge Step',
              content: '<p>The key insight: merging two <strong>sorted</strong> arrays is easy and efficient!</p>',
              code: {
                python: 'def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    \n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    \n    return merge(left, right)\n\ndef merge(left, right):\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result\n\nprint(merge_sort([38, 27, 43, 3]))\n# [3, 27, 38, 43]',
                cpp: 'void merge(vector<int>& arr, int l, int m, int r) {\n    vector<int> left(arr.begin()+l, arr.begin()+m+1);\n    vector<int> right(arr.begin()+m+1, arr.begin()+r+1);\n    int i = 0, j = 0, k = l;\n    while (i < left.size() && j < right.size())\n        arr[k++] = (left[i] <= right[j]) ? left[i++] : right[j++];\n    while (i < left.size()) arr[k++] = left[i++];\n    while (j < right.size()) arr[k++] = right[j++];\n}',
                java: '// Similar implementation in Java\n// Split array, recursively sort halves, merge back'
              },
              visual: 'sorting'
            },
            {
              title: 'Time Complexity: O(n log n)',
              content: '<p><strong>Merge Sort is O(n log n)</strong> — much faster than O(n²)!</p><ul><li>Splitting: log n levels (halving each time)</li><li>Merging: O(n) work at each level</li><li>Total: O(n log n)</li></ul><table><tr><th>Algorithm</th><th>Time</th><th>Stable?</th></tr><tr><td>Bubble Sort</td><td>O(n²)</td><td>Yes</td></tr><tr><td>Merge Sort</td><td>O(n log n)</td><td>Yes</td></tr></table><p>For 1,000,000 elements: Bubble Sort ≈ 1 trillion ops. Merge Sort ≈ 20 million ops!</p>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'What strategy does Merge Sort use?',
            options: ['Divide and Conquer', 'Brute Force', 'Greedy', 'Dynamic Programming'],
            correct: 0,
            explanation: 'Merge Sort divides the problem in half, conquers (sorts) each half recursively, and combines (merges) the results.'
          },
          {
            question: 'What is the time complexity of Merge Sort?',
            options: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'],
            correct: 0,
            explanation: 'Merge Sort splits log n times and merges in O(n) at each level = O(n log n). This is optimal for comparison-based sorting!'
          },
          {
            question: 'Merging [1, 4, 7] and [2, 3, 8] — what is the result?',
            options: ['[1, 2, 3, 4, 7, 8]', '[1, 4, 7, 2, 3, 8]', '[1, 2, 3, 4, 8, 7]', '[2, 1, 3, 4, 7, 8]'],
            correct: 0,
            explanation: 'Compare front elements of both arrays, take the smaller one: 1, then 2, then 3, then 4, then 7, then 8.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What is the result of merging these two sorted arrays?',
          type: 'predict-output',
          prompt: 'Compare the front elements of both arrays and take the smaller one each time.',
          code: {
            python: 'def merge(left, right):\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i])\n            i += 1\n        else:\n            result.append(right[j])\n            j += 1\n    result.extend(left[i:])\n    result.extend(right[j:])\n    return result\n\nprint(merge([2, 5, 8], [1, 3, 9]))',
            cpp: '// Merge {2,5,8} and {1,3,9}\n// Compare 2,1 → take 1\n// Compare 2,3 → take 2\n// Continue...',
            java: '// Same logic'
          },
          answer: '[1, 2, 3, 5, 8, 9]',
          hints: ['Compare fronts: 2 vs 1 → take 1. 2 vs 3 → take 2. 5 vs 3 → take 3.', '5 vs 9 → take 5. 8 vs 9 → take 8. Only 9 left → take 9. Result: [1,2,3,5,8,9]']
        }
      },

      // ── Level 3: Recursion ──
      {
        id: 'recursion',
        name: 'Recursion',
        icon: '🪞',
        learn: {
          slides: [
            {
              title: 'Functions That Call Themselves',
              content: '<p><strong>Recursion</strong> is when a function calls <em>itself</em>! 🪞</p><p>It\'s like standing between two mirrors — you see infinite reflections. But in programming, we need a way to <strong>stop</strong>!</p><ul><li><strong>Base case</strong>: When to stop (prevents infinite recursion)</li><li><strong>Recursive case</strong>: The function calls itself with a smaller problem</li></ul><p>Key idea: Break a big problem into <strong>smaller versions</strong> of itself.</p>',
              visual: 'none'
            },
            {
              title: 'Factorial Example',
              content: '<p><strong>Factorial</strong>: n! = n × (n-1) × ... × 1</p><p>5! = 5 × 4 × 3 × 2 × 1 = 120</p><p>Recursive definition: n! = n × (n-1)!</p><p>Base case: 0! = 1 and 1! = 1</p>',
              code: {
                python: 'def factorial(n):\n    # Base case\n    if n <= 1:\n        return 1\n    # Recursive case\n    return n * factorial(n - 1)\n\nprint(factorial(5))  # 120\n\n# How it works:\n# factorial(5) = 5 * factorial(4)\n#              = 5 * 4 * factorial(3)\n#              = 5 * 4 * 3 * factorial(2)\n#              = 5 * 4 * 3 * 2 * factorial(1)\n#              = 5 * 4 * 3 * 2 * 1\n#              = 120',
                cpp: 'int factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\ncout << factorial(5);  // 120',
                java: 'static int factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\nSystem.out.println(factorial(5));  // 120'
              },
              visual: 'stack'
            },
            {
              title: 'Recursion vs Loops',
              content: '<p>Anything recursive CAN be written iteratively (with loops), but sometimes recursion is more <strong>elegant</strong>:</p><ul><li><strong>Use recursion for</strong>: Tree traversal, divide & conquer, backtracking</li><li><strong>Use loops for</strong>: Simple counting, array processing</li></ul><p>⚠️ <strong>Stack overflow</strong>: Too many recursive calls → runs out of memory! Always ensure your base case will be reached.</p>',
              visual: 'none'
            }
          ]
        },
        quiz: [
          {
            question: 'What is a "base case" in recursion?',
            options: ['The condition that stops the recursion', 'The first function call', 'The deepest recursive call', 'A type of error'],
            correct: 0,
            explanation: 'The base case is the condition where the function stops calling itself and returns a value directly. Without it, recursion would go on forever!'
          },
          {
            question: 'What happens if a recursive function has no base case?',
            options: ['Stack overflow error (infinite recursion)', 'It returns 0', 'It runs once and stops', 'It sorts the input'],
            correct: 0,
            explanation: 'Without a base case, the function calls itself infinitely, filling up the call stack until the program crashes with a stack overflow error.'
          },
          {
            question: 'What is factorial(0)?',
            options: ['1', '0', 'Error', 'undefined'],
            correct: 0,
            explanation: 'By mathematical definition, 0! = 1. This also serves as the base case in our recursive factorial function.'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What does this recursive function return?',
          type: 'predict-output',
          prompt: 'Trace the recursive calls step by step.',
          code: {
            python: 'def sum_to(n):\n    if n <= 0:\n        return 0\n    return n + sum_to(n - 1)\n\nprint(sum_to(4))',
            cpp: 'int sumTo(int n) {\n    if (n <= 0) return 0;\n    return n + sumTo(n - 1);\n}\n// sumTo(4) = ?',
            java: 'static int sumTo(int n) {\n    if (n <= 0) return 0;\n    return n + sumTo(n - 1);\n}\n// sumTo(4) = ?'
          },
          answer: '10',
          hints: ['sum_to(4) = 4 + sum_to(3) = 4 + 3 + sum_to(2) = ...', '4 + 3 + 2 + 1 + 0 = 10']
        }
      },

      // ── Level 4: Dynamic Programming ──
      {
        id: 'dynamic-programming',
        name: 'Dynamic Programming',
        icon: '🧩',
        learn: {
          slides: [
            {
              title: 'Remember Past Results',
              content: '<p><strong>Dynamic Programming (DP)</strong> solves complex problems by:</p><ol><li>Breaking them into <strong>overlapping subproblems</strong></li><li><strong>Storing results</strong> to avoid re-computing them</li></ol><p>Think of it like this: if someone asks you "What\'s 5 × 7?" and later "What\'s 5 × 7 + 3?", you don\'t recalculate 5 × 7 — you remember it\'s 35!</p><p>This technique is called <strong>memoization</strong>.</p>',
              visual: 'none'
            },
            {
              title: 'Fibonacci — Without and With DP',
              content: '<p>Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13, ... (each number = sum of previous two)</p>',
              code: {
                python: '# ❌ SLOW: Naive recursion - O(2^n)\ndef fib_slow(n):\n    if n <= 1:\n        return n\n    return fib_slow(n-1) + fib_slow(n-2)\n\n# ✅ FAST: With memoization (DP) - O(n)\ndef fib_fast(n, memo={}):\n    if n in memo:\n        return memo[n]\n    if n <= 1:\n        return n\n    memo[n] = fib_fast(n-1, memo) + fib_fast(n-2, memo)\n    return memo[n]\n\nprint(fib_fast(10))  # 55\nprint(fib_fast(50))  # 12586269025 (instant!)',
                cpp: '// With memoization\nmap<int, long long> memo;\nlong long fib(int n) {\n    if (memo.count(n)) return memo[n];\n    if (n <= 1) return n;\n    return memo[n] = fib(n-1) + fib(n-2);\n}',
                java: '// With memoization\nstatic Map<Integer, Long> memo = new HashMap<>();\nstatic long fib(int n) {\n    if (memo.containsKey(n)) return memo.get(n);\n    if (n <= 1) return n;\n    long result = fib(n-1) + fib(n-2);\n    memo.put(n, result);\n    return result;\n}'
              },
              visual: 'tree'
            },
            {
              title: 'Bottom-Up DP',
              content: '<p>Instead of recursion + memoization (top-down), you can build the answer <strong>from the bottom up</strong>:</p>',
              code: {
                python: '# Bottom-up DP for Fibonacci\ndef fib_dp(n):\n    if n <= 1:\n        return n\n    dp = [0] * (n + 1)\n    dp[0] = 0\n    dp[1] = 1\n    for i in range(2, n + 1):\n        dp[i] = dp[i-1] + dp[i-2]\n    return dp[n]\n\nprint(fib_dp(10))  # 55\n\n# dp array: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55]',
                cpp: 'int fib(int n) {\n    if (n <= 1) return n;\n    vector<int> dp(n + 1);\n    dp[0] = 0; dp[1] = 1;\n    for (int i = 2; i <= n; i++)\n        dp[i] = dp[i-1] + dp[i-2];\n    return dp[n];\n}',
                java: 'static int fib(int n) {\n    if (n <= 1) return n;\n    int[] dp = new int[n + 1];\n    dp[0] = 0; dp[1] = 1;\n    for (int i = 2; i <= n; i++)\n        dp[i] = dp[i-1] + dp[i-2];\n    return dp[n];\n}'
              },
              visual: 'array'
            }
          ]
        },
        quiz: [
          {
            question: 'What is the main advantage of Dynamic Programming?',
            options: ['Avoids recomputing the same subproblems', 'Uses less memory', 'Always runs in O(1)', 'Sorts data faster'],
            correct: 0,
            explanation: 'DP stores previously computed results (memoization) so the same subproblem is never solved twice, dramatically reducing time complexity.'
          },
          {
            question: 'What is "memoization"?',
            options: ['Storing results of function calls to reuse later', 'A type of sorting algorithm', 'Using extra memory for arrays', 'Memorizing code syntax'],
            correct: 0,
            explanation: 'Memoization (a form of caching) stores the results of expensive function calls and returns the cached result when the same inputs occur again.'
          },
          {
            question: 'Naive recursive Fibonacci is O(2^n). With DP (memoization), it becomes?',
            options: ['O(n)', 'O(n²)', 'O(n log n)', 'O(2^n) still'],
            correct: 0,
            explanation: 'With memoization, each Fibonacci number is calculated only once. There are n numbers to calculate, so the time complexity drops to O(n)!'
          }
        ],
        code: {
          title: 'Predict the Output',
          description: 'What does fib(6) return?',
          type: 'predict-output',
          prompt: 'Build the Fibonacci sequence: 0, 1, 1, 2, 3, 5, 8...',
          code: {
            python: 'def fib(n, memo={}):\n    if n in memo:\n        return memo[n]\n    if n <= 1:\n        return n\n    memo[n] = fib(n-1, memo) + fib(n-2, memo)\n    return memo[n]\n\nprint(fib(6))',
            cpp: '// Fibonacci sequence:\n// fib(0)=0, fib(1)=1, fib(2)=1\n// fib(3)=2, fib(4)=3, fib(5)=5\n// fib(6)=?',
            java: '// Same Fibonacci logic'
          },
          answer: '8',
          hints: ['The Fibonacci sequence: 0, 1, 1, 2, 3, 5, 8, 13, ...', 'fib(6) = fib(5) + fib(4) = 5 + 3 = 8']
        }
      }
    ],

    // ── BOSS: The Algorithm Dragon ──
    boss: {
      name: '🐉 The Algorithm Dragon',
      description: 'The ultimate boss! Defeat the mighty Algorithm Dragon to become a true DSA Champion!',
      questions: [
        {
          question: 'Which sorting algorithm is the fastest in the WORST case?',
          options: ['Merge Sort — O(n log n)', 'Bubble Sort — O(n²)', 'Quick Sort — O(n²) worst case', 'Selection Sort — O(n²)'],
          correct: 0,
          explanation: 'Merge Sort guarantees O(n log n) even in the worst case. Quick Sort CAN be O(n²) in the worst case (though average is O(n log n)).'
        },
        {
          question: 'What does this code return?\n\ndef mystery(n):\n    if n <= 0:\n        return 0\n    return 1 + mystery(n // 2)',
          options: ['The number of times n can be halved (≈ log₂ n)', 'n squared', 'n factorial', 'The sum of digits'],
          correct: 0,
          explanation: 'Each recursive call halves n. It counts how many times you can halve n before reaching 0, which is approximately log₂(n).'
        },
        {
          question: 'You need to find the 3 largest elements in an unsorted array of 1 million elements. Best approach?',
          options: ['Use a min-heap of size 3', 'Sort the entire array', 'Use Bubble Sort with 3 passes', 'Binary search'],
          correct: 0,
          explanation: 'A min-heap of size 3: scan the array once (O(n)), maintain only the 3 largest seen. Much faster than sorting the whole array O(n log n)!'
        },
        {
          question: 'The DP approach to the "climbing stairs" problem (1 or 2 steps at a time, how many ways to reach step n) is similar to?',
          options: ['Fibonacci sequence', 'Binary search', 'Bubble sort', 'Linear search'],
          correct: 0,
          explanation: 'ways(n) = ways(n-1) + ways(n-2) — exactly the Fibonacci recurrence! You can reach step n from step n-1 (1 step) or n-2 (2 steps).'
        },
        {
          question: 'You need to merge 4 sorted arrays [1,5], [2,8], [3,6], [4,7] into one sorted array. How many total comparisons does Merge Sort\'s merge approach need in the worst case?',
          options: ['About 7-10 comparisons (merge in pairs)', 'Exactly 4 comparisons', '32 comparisons', '1 comparison'],
          correct: 0,
          explanation: 'Merge in pairs: merge [1,5]+[2,8]→[1,2,5,8] (~3 comparisons), merge [3,6]+[4,7]→[3,4,6,7] (~3 comparisons), merge the two results (~4-5 comparisons) ≈ 10 total.'
        }
      ]
    }
  }
];
