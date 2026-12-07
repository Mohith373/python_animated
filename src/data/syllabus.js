export const SYLLABUS = [
  {
    id: 'mod-1',
    title: '1. Setup & Basics',
    lessons: [
      { id: 'intro', title: 'Python Course Introduction', time: '0:00', code: 'print("Welcome to Visual Python!")\n# Click the interactive nodes to explore' },
      { id: 'roadmap', title: 'Python Learning Roadmap', time: '2:07', code: 'skills = ["Basics", "Data Structures", "Functions", "Projects"]\nfor step in skills:\n    print(f"Mastering: {step}")' },
      { id: 'how-it-works', title: 'What Is Python & How It Works', time: '5:55', code: 'x = 10\ny = 20\nprint(x + y)  # Compiled to bytecode -> PVM' },
      { id: 'installing', title: 'Installing Python', time: '12:48', code: '# Terminal Check\n$ python --version\nPython 3.13.0\n$ pip --version' },
      { id: 'comments-print', title: 'Comments & print()', time: '26:11', code: '# Single-line comment\nprint("Hello", "Python", sep=" -> ", end="!")' },
      { id: 'variables', title: 'Variables', time: '52:01', code: 'x = 10\ny = x\nx = 25' },
      { id: 'user-input', title: 'User input()', time: '1:05:39', code: 'name = input("Enter name: ")\nage = int(input("Enter age: "))\nprint(f"Hi {name}, next year you will be {age + 1}")' },
    ],
  },
  {
    id: 'mod-2',
    title: '2. Strings & Numbers',
    lessons: [
      { id: 'data-types', title: 'Python Data Types', time: '1:14:25', code: 'a = 42          # int\nb = 3.14        # float\nc = "Python"    # str\nd = True        # bool' },
      { id: 'string-basics', title: 'String Basics & Transformations', time: '1:46:54', code: 'text = "  python programming  "\nprint(text.strip().title())' },
      { id: 'indexing-slicing', title: 'Indexing & Slicing', time: '2:16:56', code: 'word = "PYTHON"\nprint(word[1:5:1])  # "YTHO"' },
      { id: 'search-case', title: 'Search, Validation & Case Conversion', time: '2:39:04', code: 'email = "mohith@example.com"\nprint(email.endswith(".com"), email.find("@"))' },
      { id: 'int-float-math', title: 'Integer & Float, Types, Math', time: '2:59:31', code: 'print(17 // 5)  # Floor division: 3\nprint(17 % 5)   # Modulo: 2\nprint(2 ** 4)   # Power: 16' },
      { id: 'rounding-random', title: 'Rounding, Random, Validation', time: '3:11:33', code: 'import random\nnum = round(3.14159, 2)\ndice = random.randint(1, 6)' },
    ],
  },
  {
    id: 'mod-3',
    title: '3. Logic & Control Flow',
    lessons: [
      { id: 'booleans', title: 'Boolean Values', time: '3:28:04', code: 'print(bool(1), bool(0), bool(""), bool("Hi"))' },
      { id: 'comparison-logical', title: 'Comparison & Logical Operators', time: '3:42:33', code: 'age = 21\nhas_id = True\nprint(age >= 18 and has_id)' },
      { id: 'membership-identity', title: 'Membership & Identity Operators', time: '4:06:13', code: 'a = [1, 2]\nb = [1, 2]\nprint(a == b, a is b, 2 in a)' },
      { id: 'if-else', title: 'If, Else, Elif', time: '4:19:19', code: 'score = 82\nif score >= 90:\n    grade = "A"\nelif score >= 75:\n    grade = "B"\nelse:\n    grade = "C"' },
      { id: 'nested-conditions', title: 'Nested & Advanced Conditions', time: '4:40:34', code: 'if user_active:\n    if is_admin:\n        grant_access()' },
      { id: 'inline-match', title: 'Inline If & Match Case', time: '4:57:33', code: 'status = "Even" if n % 2 == 0 else "Odd"\nmatch status:\n    case "Even": print("2x")' },
    ],
  },
  {
    id: 'mod-4',
    title: '4. Loops',
    lessons: [
      { id: 'for-loops', title: 'For Loops', time: '5:24:56', code: 'for item in ["A", "B", "C"]:\n    print(item)' },
      { id: 'break-continue', title: 'Break, Continue, Pass', time: '5:47:57', code: 'for i in range(1, 6):\n    if i == 3: continue\n    if i == 5: break\n    print(i)' },
      { id: 'for-else-nested', title: 'For-Else & Nested Loops', time: '6:18:39', code: 'for r in range(3):\n    for c in range(3):\n        print(r, c)' },
      { id: 'while-loops', title: 'While Loops', time: '6:40:52', code: 'count = 3\nwhile count > 0:\n    print(count)\n    count -= 1' },
    ],
  },
  {
    id: 'mod-5',
    title: '5. Lists & Comprehensions',
    lessons: [
      { id: 'lists-overview', title: 'Lists Overview', time: '7:10:04', code: 'nums = [10, 20, 30, 40]' },
      { id: 'creating-accessing', title: 'Creating & Accessing Lists', time: '7:19:40', code: 'matrix = [[1, 2], [3, 4]]\nprint(matrix[1][0])' },
      { id: 'unpacking-analyzing', title: 'Unpacking & Analyzing', time: '7:48:08', code: 'first, *middle, last = [10, 20, 30, 40, 50]' },
      { id: 'add-remove-update', title: 'Add, Remove & Update', time: '8:19:18', code: 'items = ["a", "b"]\nitems.append("c")\nitems.insert(1, "x")\nitems.pop()' },
      { id: 'sorting-combining', title: 'Sorting & Combining', time: '8:41:46', code: 'nums = [4, 1, 9, 2]\nnums.sort()' },
      { id: 'lambda-comprehension', title: 'Iterables, Lambda & List Comprehension', time: '9:18:29', code: 'evens = [x * 2 for x in range(6) if x % 2 == 0]' },
    ],
  },
  {
    id: 'mod-6',
    title: '6. Tuples, Sets & Dictionaries',
    lessons: [
      { id: 'tuples', title: 'Tuples', time: '—', code: 'coords = (17.6868, 83.2185)  # Immutable' },
      { id: 'sets', title: 'Sets', time: '—', code: 'unique_tags = {"python", "ai", "python"}' },
      { id: 'dictionaries', title: 'Dictionaries', time: '—', code: 'student = {"name": "Mohith", "year": 3}' },
    ],
  },
  {
    id: 'mod-7',
    title: '7. Functions',
    lessons: [
      { id: 'functions-intro', title: 'Functions Introduction', time: '—', code: 'def greet():\n    print("Hello!")\ngreet()' },
      { id: 'params-return', title: 'Function Parameters & Return', time: '—', code: 'def add(a, b=10):\n    return a + b' },
      { id: 'function-types', title: 'Types of Python Functions', time: '—', code: 'square = lambda x: x ** 2' },
      { id: 'clean-functions', title: 'Writing Clean Functions', time: '—', code: 'def calculate_tax(amount: float, rate: float = 0.18) -> float:\n    return round(amount * rate, 2)' },
    ],
  },
];