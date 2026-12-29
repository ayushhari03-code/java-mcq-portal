/**
 * Java ICSE & Kerala Syllabus MCQ Bank
 * Each question has:
 * - id: unique number
 * - syllabus: "icse" | "kerala"
 * - topic: topic name
 * - question: prompt text
 * - code: optional Java snippet
 * - options: array of 4 strings
 * - answer: 0-based index of correct option
 * - explanation: detailed explanation
 */
const QUESTION_BANK = [
  // ==================== ICSE: OOP & BASICS ====================
  {
    id: 1,
    syllabus: "icse",
    topic: "OOP Principles",
    question: "Which Object-Oriented Programming principle binds data and methods together into a single unit and restricts direct access to some of the object's components?",
    options: ["Inheritance", "Polymorphism", "Encapsulation", "Abstraction"],
    answer: 2,
    explanation: "Encapsulation wraps data (variables) and code (methods) together in a class and protects data from outside interference using access specifiers like private."
  },
  {
    id: 2,
    syllabus: "icse",
    topic: "OOP Principles",
    question: "In Java, when a class acquires the properties and behaviours of another class, it is known as:",
    options: ["Encapsulation", "Inheritance", "Data Hiding", "Message Passing"],
    answer: 1,
    explanation: "Inheritance (using the 'extends' keyword in Java) allows a subclass to inherit fields and methods from a superclass, promoting code reusability."
  },
  {
    id: 3,
    syllabus: "icse",
    topic: "Data Types & Casting",
    question: "What is the size (in bytes) of the 'char' data type in Java?",
    options: ["1 byte", "2 bytes", "4 bytes", "8 bytes"],
    answer: 1,
    explanation: "Java uses 16-bit Unicode characters, so 'char' occupies 2 bytes (16 bits) in memory, ranging from 0 to 65,535."
  },
  {
    id: 4,
    syllabus: "icse",
    topic: "Data Types & Casting",
    question: "What is the output of the following Java statement?",
    code: "System.out.println((int) 'A' + 'B');",
    options: ["AB", "131", "65B", "Compilation Error"],
    answer: 1,
    explanation: "(int)'A' is 65. Adding 'B' (ASCII/Unicode 66) promotes 'B' to int, resulting in 65 + 66 = 131."
  },
  {
    id: 5,
    syllabus: "icse",
    topic: "Operators & Expressions",
    question: "Evaluate the value of 'z' after executing the following Java code:",
    code: "int x = 5, y = 10;\nint z = ++x * y-- + x;",
    options: ["66", "60", "56", "72"],
    answer: 0,
    explanation: "++x increments x to 6. y-- uses y as 10, then decrements y to 9. So 6 * 10 + 6 = 66."
  },
  {
    id: 6,
    syllabus: "icse",
    topic: "Operators & Expressions",
    question: "What will be the output of the ternary expression below?",
    code: "int a = 12, b = 18;\nint max = (a > b) ? a * 2 : b + 5;\nSystem.out.println(max);",
    options: ["24", "18", "23", "12"],
    answer: 2,
    explanation: "Since (12 > 18) is false, the false-branch (b + 5) executes: 18 + 5 = 23."
  },
  {
    id: 7,
    syllabus: "icse",
    topic: "Operators & Expressions",
    question: "Which of the following is NOT a valid Java identifier?",
    options: ["_totalMarks", "$price", "2ndValue", "max_value_1"],
    answer: 2,
    explanation: "Java identifiers cannot begin with a digit. They may start with a letter, underscore (_), or dollar sign ($)."
  },
  {
    id: 8,
    syllabus: "icse",
    topic: "Conditional & Loops",
    question: "What is the output of this switch-case snippet (note the missing break)?",
    code: "int ch = 2;\nswitch (ch) {\n  case 1: System.out.print(\"One \");\n  case 2: System.out.print(\"Two \");\n  case 3: System.out.print(\"Three \"); break;\n  default: System.out.print(\"Other\");\n}",
    options: ["Two ", "Two Three ", "Two Three Other", "Compilation Error"],
    answer: 1,
    explanation: "Case 2 matches and prints 'Two '. Due to fall-through (no break), case 3 also executes and prints 'Three ', then break exits the switch."
  },
  {
    id: 9,
    syllabus: "icse",
    topic: "Conditional & Loops",
    question: "How many times will the body of the following do-while loop execute?",
    code: "int i = 10;\ndo {\n  System.out.println(i);\n  i += 2;\n} while (i < 10);",
    options: ["0 times", "1 time", "5 times", "Infinite times"],
    answer: 1,
    explanation: "A do-while loop is exit-controlled, so its body executes at least once before checking the condition (12 < 10 is false)."
  },
  {
    id: 10,
    syllabus: "icse",
    topic: "Conditional & Loops",
    question: "What does the following loop print?",
    code: "for (int i = 1; i <= 5; i++) {\n  if (i == 3) continue;\n  System.out.print(i + \" \");\n}",
    options: ["1 2 ", "1 2 4 5 ", "1 2 3 4 5 ", "3 "],
    answer: 1,
    explanation: "'continue' skips the rest of the current iteration when i == 3, so 3 is not printed, and the loop continues with 4 and 5."
  },

  // ==================== ICSE: MATH & LIBRARY CLASSES ====================
  {
    id: 11,
    syllabus: "icse",
    topic: "Math & Library Classes",
    question: "What is the output of Math.ceil(-4.7) + Math.floor(-4.7)?",
    options: ["-9.0", "-8.0", "-10.0", "-9"],
    answer: 0,
    explanation: "Math.ceil(-4.7) returns -4.0 (smallest integer >= -4.7), and Math.floor(-4.7) returns -5.0 (largest integer <= -4.7). Their sum is -9.0."
  },
  {
    id: 12,
    syllabus: "icse",
    topic: "Math & Library Classes",
    question: "What does Math.rint(6.5) return in Java?",
    options: ["7.0", "6.0", "6", "7"],
    answer: 1,
    explanation: "Math.rint() uses round-half-to-even (banker's rounding). For 6.5, the two closest integers are 6 and 7; 6 is even, so it returns 6.0."
  },
  {
    id: 13,
    syllabus: "icse",
    topic: "Math & Library Classes",
    question: "Which wrapper class method converts the String \"256\" into a primitive int?",
    options: ["Integer.valueOf(\"256\")", "Integer.parseInt(\"256\")", "Int.parse(\"256\")", "String.toInt(\"256\")"],
    answer: 1,
    explanation: "Integer.parseInt(String) returns a primitive int, whereas Integer.valueOf(String) returns an Integer object."
  },
  {
    id: 14,
    syllabus: "icse",
    topic: "Math & Library Classes",
    question: "What is the return type of Character.isLetterOrDigit('7')?",
    options: ["int", "char", "boolean", "String"],
    answer: 2,
    explanation: "Character.isLetterOrDigit(char) returns a boolean (true if the character is a letter or digit, false otherwise)."
  },
  {
    id: 15,
    syllabus: "icse",
    topic: "Math & Library Classes",
    question: "What is the output of Math.pow(Math.sqrt(16), 2)?",
    options: ["16", "16.0", "4.0", "256.0"],
    answer: 1,
    explanation: "Math.sqrt(16) is 4.0, and Math.pow(4.0, 2) returns a double value 16.0."
  },

  // ==================== ICSE: STRINGS ====================
  {
    id: 16,
    syllabus: "icse",
    topic: "String Handling",
    question: "What is the output of the following String code?",
    code: "String s = \"COMPUTER\";\nSystem.out.println(s.substring(3, 6));",
    options: ["MPUT", "PUT", "MPU", "OMP"],
    answer: 1,
    explanation: "substring(start, end) includes index 'start' (3 -> 'P') up to 'end - 1' (5 -> 'T'), giving \"PUT\"."
  },
  {
    id: 17,
    syllabus: "icse",
    topic: "String Handling",
    question: "What does \"APPLE\".compareTo(\"BANANA\") return?",
    options: ["1", "-1", "0", "true"],
    answer: 1,
    explanation: "compareTo() compares lexicographically by Unicode value: 'A' (65) - 'B' (66) = -1."
  },
  {
    id: 18,
    syllabus: "icse",
    topic: "String Handling",
    question: "What is the output of the following snippet?",
    code: "String a = \"ICSE\";\nString b = new String(\"ICSE\");\nSystem.out.println((a == b) + \" \" + a.equals(b));",
    options: ["true true", "false true", "true false", "false false"],
    answer: 1,
    explanation: "'==' compares object references (false because 'new' creates a separate heap object), while equals() compares content (true)."
  },
  {
    id: 19,
    syllabus: "icse",
    topic: "String Handling",
    question: "What will be printed by the code below?",
    code: "String s = \"MISSISSIPPI\";\nSystem.out.println(s.lastIndexOf('S') - s.indexOf('S'));",
    options: ["4", "3", "5", "6"],
    answer: 0,
    explanation: "First 'S' is at index 2; last 'S' is at index 6. 6 - 2 = 4."
  },
  {
    id: 20,
    syllabus: "icse",
    topic: "String Handling",
    question: "Which String method removes leading and trailing whitespace from a string?",
    options: ["stripAll()", "trim()", "clean()", "replace(\" \", \"\")"],
    answer: 1,
    explanation: "trim() removes leading and trailing whitespace characters (ASCII <= 32) without removing spaces in the middle."
  },

  // ==================== ICSE: ARRAYS & METHODS & CONSTRUCTORS ====================
  {
    id: 21,
    syllabus: "icse",
    topic: "Arrays",
    question: "What is the output of the following array snippet?",
    code: "int[] arr = {2, 4, 6, 8, 10};\nSystem.out.println(arr.length + \" \" + arr[arr.length - 2]);",
    options: ["5 8", "4 8", "5 10", "5 6"],
    answer: 0,
    explanation: "arr.length is 5. arr[5 - 2] = arr[3], which is 8."
  },
  {
    id: 22,
    syllabus: "icse",
    topic: "Arrays",
    question: "What is a mandatory precondition for applying Binary Search on a 1D array?",
    options: [
      "Array length must be even",
      "Array must contain only positive numbers",
      "Array must be sorted",
      "Array must have no duplicate elements"
    ],
    answer: 2,
    explanation: "Binary Search repeatedly halves the search interval by comparing with the middle element, which only works if the array is sorted."
  },
  {
    id: 23,
    syllabus: "icse",
    topic: "Arrays",
    question: "In a 2D array declaration int[][] m = new int[3][4]; how many total elements can 'm' store?",
    options: ["7", "12", "16", "9"],
    answer: 1,
    explanation: "3 rows * 4 columns = 12 int elements."
  },
  {
    id: 24,
    syllabus: "icse",
    topic: "Methods & Constructors",
    question: "Which statement is TRUE about a constructor in Java?",
    options: [
      "It must have a void return type",
      "It can be static",
      "Its name must match the class name and it has no return type",
      "It is called only using the 'super' keyword"
    ],
    answer: 2,
    explanation: "A constructor has the exact same name as its class, has no return type (not even void), and is invoked automatically when an object is created with 'new'."
  },
  {
    id: 25,
    syllabus: "icse",
    topic: "Methods & Constructors",
    question: "Passing an array to a method in Java is an example of:",
    options: [
      "Call by value (reference value is copied)",
      "Pure call by value where changes never affect the original array",
      "Macro expansion",
      "Constructor chaining"
    ],
    answer: 0,
    explanation: "Java passes object/array references by value. Therefore, modifying elements of the array inside the method modifies the original array."
  },
  {
    id: 26,
    syllabus: "icse",
    topic: "Methods & Constructors",
    question: "Which keyword is used inside a method or constructor to refer to the current object?",
    options: ["self", "current", "this", "me"],
    answer: 2,
    explanation: "The 'this' keyword refers to the current instance of the class, commonly used to resolve shadowing between instance variables and parameters."
  },

  // ==================== KERALA SCERT: JAVA ARCHITECTURE & BASICS ====================
  {
    id: 27,
    syllabus: "kerala",
    topic: "Java Architecture & JVM",
    question: "What makes Java a platform-independent programming language?",
    options: [
      "Java source code is directly executed by the OS kernel",
      "Java compiler produces Bytecode (.class) which is executed by the JVM on any platform",
      "Java does not use variables or pointers",
      "Java programs are written only in HTML"
    ],
    answer: 1,
    explanation: "javac compiles .java source files into platform-neutral Bytecode (.class), which any platform's JVM can interpret/JIT-compile."
  },
  {
    id: 28,
    syllabus: "kerala",
    topic: "Java Architecture & JVM",
    question: "Which component contains the tools needed to develop Java programs (such as javac, java, javadoc) along with the JRE?",
    options: ["JVM", "JDK", "JIT", "API"],
    answer: 1,
    explanation: "JDK (Java Development Kit) includes the JRE (Java Runtime Environment) plus development tools like the compiler (javac) and debugger."
  },
  {
    id: 29,
    syllabus: "kerala",
    topic: "Java Architecture & JVM",
    question: "What is the correct signature of the main() method in a standalone Java application?",
    options: [
      "public void main(String args)",
      "static void main(String[] args)",
      "public static void main(String[] args)",
      "private static int main(String[] args)"
    ],
    answer: 2,
    explanation: "The JVM looks for 'public static void main(String[] args)' (or String... args) as the entry point."
  },
  {
    id: 30,
    syllabus: "kerala",
    topic: "Input & Packages",
    question: "Which package must be imported to use the Scanner class for keyboard input in Java?",
    options: ["java.io", "java.lang", "java.util", "java.awt"],
    answer: 2,
    explanation: "The Scanner class belongs to the java.util package (import java.util.Scanner;)."
  },
  {
    id: 31,
    syllabus: "kerala",
    topic: "Input & Packages",
    question: "Which package is imported automatically by default in every Java program?",
    options: ["java.util", "java.io", "java.lang", "java.net"],
    answer: 2,
    explanation: "java.lang (containing String, System, Math, Object, Integer, etc.) is implicitly imported into every Java source file."
  },

  // ==================== KERALA SCERT: INHERITANCE & POLYMORPHISM ====================
  {
    id: 32,
    syllabus: "kerala",
    topic: "Inheritance & Polymorphism",
    question: "Does Java support multiple inheritance of classes using 'extends'?",
    options: [
      "Yes, a class can extend multiple classes separated by commas",
      "No, a class can extend only one superclass, though it can implement multiple interfaces",
      "Yes, only if the classes are abstract",
      "No, Java does not support inheritance at all"
    ],
    answer: 1,
    explanation: "Java avoids the Diamond Problem by disallowing multiple class inheritance; instead, a class can implement multiple interfaces."
  },
  {
    id: 33,
    syllabus: "kerala",
    topic: "Inheritance & Polymorphism",
    question: "What is the purpose of the 'super' keyword in a subclass?",
    options: [
      "To make a class final",
      "To refer to immediate parent class variables, methods, or constructors",
      "To create a static variable",
      "To terminate a loop"
    ],
    answer: 1,
    explanation: "'super' accesses overridden parent methods, hidden parent fields, or invokes the parent class constructor via super(...)."
  },
  {
    id: 34,
    syllabus: "kerala",
    topic: "Inheritance & Polymorphism",
    question: "Defining multiple methods in the same class with the same name but different parameter lists is called:",
    options: ["Method Overriding", "Method Overloading", "Dynamic Binding", "Encapsulation"],
    answer: 1,
    explanation: "Method Overloading is compile-time polymorphism where methods share a name but differ in number, type, or order of parameters."
  },
  {
    id: 35,
    syllabus: "kerala",
    topic: "Inheritance & Polymorphism",
    question: "What is the output of the following polymorphism snippet?",
    code: "class A { void show() { System.out.print(\"A\"); } }\nclass B extends A { void show() { System.out.print(\"B\"); } }\n// In main:\nA obj = new B();\nobj.show();",
    options: ["A", "B", "AB", "Compilation Error"],
    answer: 1,
    explanation: "Runtime polymorphism (dynamic method dispatch): the actual object is of type B, so B's overridden show() method executes."
  },
  {
    id: 36,
    syllabus: "kerala",
    topic: "Inheritance & Polymorphism",
    question: "Which keyword prevents a class from being inherited (subclassed)?",
    options: ["static", "private", "final", "abstract"],
    answer: 2,
    explanation: "A class declared with 'final' (e.g., final class String) cannot be extended by any other class."
  },

  // ==================== KERALA SCERT: ACCESS SPECIFIERS & ABSTRACT/INTERFACE ====================
  {
    id: 37,
    syllabus: "kerala",
    topic: "Access Specifiers",
    question: "Which access specifier allows a member to be accessed within the same package AND by subclasses in other packages?",
    options: ["private", "default (package-private)", "protected", "public"],
    answer: 2,
    explanation: "'protected' grants access to classes in the same package as well as subclasses in different packages."
  },
  {
    id: 38,
    syllabus: "kerala",
    topic: "Interfaces & Abstract Classes",
    question: "Which keyword is used by a class to inherit an interface in Java?",
    options: ["extends", "implements", "inherits", "uses"],
    answer: 1,
    explanation: "A class uses 'implements' to implement an interface, while an interface uses 'extends' to extend another interface."
  },
  {
    id: 39,
    syllabus: "kerala",
    topic: "Interfaces & Abstract Classes",
    question: "Can we instantiate an abstract class directly using the 'new' operator?",
    options: [
      "Yes, always",
      "No, an abstract class cannot be instantiated directly",
      "Yes, if it has no abstract methods",
      "Only inside a static block"
    ],
    answer: 1,
    explanation: "An abstract class cannot be instantiated directly; you must subclass it and implement all abstract methods (or use an anonymous subclass)."
  },

  // ==================== KERALA SCERT: EXCEPTION HANDLING ====================
  {
    id: 40,
    syllabus: "kerala",
    topic: "Exception Handling",
    question: "Which block in Java exception handling is ALWAYS executed regardless of whether an exception occurs or not?",
    options: ["try", "catch", "finally", "throw"],
    answer: 2,
    explanation: "The 'finally' block always executes after try/catch (unless the JVM exits via System.exit()), making it ideal for closing resources."
  },
  {
    id: 41,
    syllabus: "kerala",
    topic: "Exception Handling",
    question: "What is the output of the following exception-handling code?",
    code: "try {\n  int a = 10 / 0;\n  System.out.print(\"Try \");\n} catch (ArithmeticException e) {\n  System.out.print(\"Catch \");\n} finally {\n  System.out.print(\"Finally\");\n}",
    options: ["Try Finally", "Catch Finally", "Try Catch Finally", "Runtime Crash"],
    answer: 1,
    explanation: "10 / 0 throws ArithmeticException, skipping 'Try '. The catch block prints 'Catch ', and finally prints 'Finally'."
  },
  {
    id: 42,
    syllabus: "kerala",
    topic: "Exception Handling",
    question: "Which exception is thrown when accessing an invalid index of a Java array?",
    options: [
      "NullPointerException",
      "NumberFormatException",
      "ArrayIndexOutOfBoundsException",
      "InputMismatchException"
    ],
    answer: 2,
    explanation: "Accessing index < 0 or >= array.length throws ArrayIndexOutOfBoundsException at runtime."
  },
  {
    id: 43,
    syllabus: "kerala",
    topic: "Exception Handling",
    question: "What is the difference between 'throw' and 'throws' in Java?",
    options: [
      "No difference; they are synonyms",
      "'throw' explicitly throws an exception object; 'throws' declares exceptions in a method signature",
      "'throws' is used inside a method body; 'throw' is used in class headers",
      "'throw' is only for checked exceptions"
    ],
    answer: 1,
    explanation: "'throw new Exception()' triggers an exception inside a block, whereas 'throws' in a method header warns callers of potential exceptions."
  },

  // ==================== MIXED CODE TRACING (ICSE & KERALA) ====================
  {
    id: 44,
    syllabus: "icse",
    topic: "Conditional & Loops",
    question: "What is the output of this nested loop?",
    code: "int sum = 0;\nfor (int i = 1; i <= 3; i++) {\n  for (int j = 1; j <= i; j++) {\n    sum += j;\n  }\n}\nSystem.out.println(sum);",
    options: ["6", "10", "12", "9"],
    answer: 1,
    explanation: "i=1: j=1 (sum=1). i=2: j=1,2 (sum=1+1+2=4). i=3: j=1,2,3 (sum=4+1+2+3=10)."
  },
  {
    id: 45,
    syllabus: "icse",
    topic: "Data Types & Casting",
    question: "What is the output of the following expression?",
    code: "System.out.println(10 + 20 + \"Java\" + 10 + 20);",
    options: ["30Java30", "30Java1020", "1020Java1020", "Compilation Error"],
    answer: 1,
    explanation: "Left-to-right evaluation: 10 + 20 = 30. 30 + \"Java\" = \"30Java\". Subsequent '+' operations concatenate strings: \"30Java1020\"."
  },
  {
    id: 46,
    syllabus: "kerala",
    topic: "Static & Memory",
    question: "Which statement is TRUE about a 'static' variable in a Java class?",
    options: [
      "Each object gets its own separate copy of the static variable",
      "A single copy is shared among all instances of the class",
      "Static variables cannot be modified",
      "Static variables must be declared inside a constructor"
    ],
    answer: 1,
    explanation: "A static (class) variable belongs to the class itself rather than any individual object, so all objects share the same copy."
  },
  {
    id: 47,
    syllabus: "icse",
    topic: "String Handling",
    question: "What does \"PROGRAM\".charAt(2) + \"PROGRAM\".indexOf('G') evaluate to?",
    options: ["O3", "82", "G3", "114"],
    answer: 1,
    explanation: "charAt(2) is 'O' (Unicode 79). indexOf('G') is 3. Adding char + int promotes 'O' to 79: 79 + 3 = 82."
  },
  {
    id: 48,
    syllabus: "kerala",
    topic: "Arrays",
    question: "What is the default value of elements in a newly created boolean array: boolean[] flags = new boolean[4];?",
    options: ["true", "false", "null", "0"],
    answer: 1,
    explanation: "In Java, newly allocated boolean arrays are automatically initialized to false."
  },
  {
    id: 49,
    syllabus: "icse",
    topic: "Arrays",
    question: "How many comparisons are made in the worst case during a Linear Search on an array of 100 elements?",
    options: ["1", "10", "50", "100"],
    answer: 3,
    explanation: "In Linear Search, if the target is at the last index or not present, all 100 elements must be checked."
  },
  {
    id: 50,
    syllabus: "kerala",
    topic: "OOP Principles",
    question: "Which keyword is used in Java to allocate memory for a new object on the heap?",
    options: ["malloc", "create", "new", "alloc"],
    answer: 2,
    explanation: "The 'new' operator instantiates a class by allocating memory on the heap and invoking the constructor."
  }
];
