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
  },
  // ==================== ADDITIONAL ICSE & KERALA MCQs (51-80) ====================
  {
    id: 51,
    syllabus: "icse",
    topic: "Operators & Expressions",
    question: "What is the result of 17 % -5 in Java?",
    options: ["2", "-2", "3", "-3"],
    answer: 0,
    explanation: "In Java, the sign of the modulus (%) result always matches the sign of the dividend (17), so 17 % -5 = 2."
  },
  {
    id: 52,
    syllabus: "icse",
    topic: "Operators & Expressions",
    question: "What is the output of the following bitwise expression?",
    code: "System.out.println(5 & 3);",
    options: ["7", "1", "6", "15"],
    answer: 1,
    explanation: "5 in binary is 0101 and 3 is 0011. Bitwise AND (0101 & 0011) = 0001 = 1."
  },
  {
    id: 53,
    syllabus: "icse",
    topic: "Data Types & Casting",
    question: "Which of the following causes a compilation error without explicit casting?",
    options: ["int a = 'A';", "double d = 10;", "float f = 3.14;", "long l = 100;"],
    answer: 2,
    explanation: "3.14 is a double literal by default; assigning it to float requires 3.14f or (float) 3.14."
  },
  {
    id: 54,
    syllabus: "icse",
    topic: "Data Types & Casting",
    question: "What is the default value of a local variable declared inside a method in Java?",
    options: ["0", "null", "false", "No default value (must be initialized before use)"],
    answer: 3,
    explanation: "Unlike instance/static fields, local variables in Java are not given default values and cause a compile error if read before initialization."
  },
  {
    id: 55,
    syllabus: "icse",
    topic: "Math & Library Classes",
    question: "What is the output of Math.round(-3.5) in Java?",
    options: ["-4", "-3", "-4.0", "-3.0"],
    answer: 1,
    explanation: "Math.round(double) returns a long by computing Math.floor(x + 0.5). For -3.5: floor(-3.5 + 0.5) = floor(-3.0) = -3."
  },
  {
    id: 56,
    syllabus: "icse",
    topic: "Math & Library Classes",
    question: "What range of values does Math.random() return?",
    options: ["0.0 to 1.0 inclusive", "0.0 (inclusive) to 1.0 (exclusive)", "1 to 100", "-1.0 to 1.0"],
    answer: 1,
    explanation: "Math.random() returns a double greater than or equal to 0.0 and strictly less than 1.0."
  },
  {
    id: 57,
    syllabus: "icse",
    topic: "Math & Library Classes",
    question: "What does Character.toUpperCase('9') return?",
    options: ["Compilation Error", "'9'", "0", "Exception"],
    answer: 1,
    explanation: "If the character has no uppercase equivalent (like digits or symbols), Character.toUpperCase() returns the character unchanged."
  },
  {
    id: 58,
    syllabus: "icse",
    topic: "String Handling",
    question: "What is the output of the following String code?",
    code: "String s = \"KERALA\";\nSystem.out.println(s.replace('A', 'O'));",
    options: ["KEROLO", "KEROLA", "KERALO", "KERALA"],
    answer: 0,
    explanation: "replace('A', 'O') replaces all occurrences of 'A' with 'O', producing \"KEROLO\"."
  },
  {
    id: 59,
    syllabus: "icse",
    topic: "String Handling",
    question: "What does \"Hello\".concat(\"World\").length() return?",
    options: ["5", "10", "11", "9"],
    answer: 1,
    explanation: "\"Hello\".concat(\"World\") produces \"HelloWorld\", which has 10 characters."
  },
  {
    id: 60,
    syllabus: "icse",
    topic: "String Handling",
    question: "Why are String objects called immutable in Java?",
    options: [
      "They cannot be printed",
      "Once created, their character sequence cannot be modified in place",
      "They cannot be passed to methods",
      "They have no methods"
    ],
    answer: 1,
    explanation: "Any operation like concat() or replace() creates a new String object rather than modifying the original String."
  },
  {
    id: 61,
    syllabus: "icse",
    topic: "Conditional & Loops",
    question: "Which loop is guaranteed to execute at least once even if the condition is initially false?",
    options: ["for", "while", "do-while", "enhanced for-each"],
    answer: 2,
    explanation: "do-while checks the loop condition at the bottom (exit-controlled), so the body always runs at least once."
  },
  {
    id: 62,
    syllabus: "icse",
    topic: "Conditional & Loops",
    question: "What is the output of the following loop?",
    code: "int p = 1;\nfor (int i = 1; i <= 4; i++) {\n  p *= i;\n}\nSystem.out.println(p);",
    options: ["10", "16", "24", "120"],
    answer: 2,
    explanation: "This computes 4! = 1 * 2 * 3 * 4 = 24."
  },
  {
    id: 63,
    syllabus: "icse",
    topic: "Arrays",
    question: "In Bubble Sort on an array of n elements, how many passes are needed in the worst case?",
    options: ["n", "n - 1", "n / 2", "log2(n)"],
    answer: 1,
    explanation: "After n - 1 passes, n - 1 elements are placed in their final positions, leaving the last element automatically sorted."
  },
  {
    id: 64,
    syllabus: "icse",
    topic: "Arrays",
    question: "What is the output of the following 2D array code?",
    code: "int[][] a = {{1, 2}, {3, 4, 5}};\nSystem.out.println(a.length + \" \" + a[1].length);",
    options: ["2 2", "2 3", "5 3", "3 2"],
    answer: 1,
    explanation: "a.length is the number of rows (2). a[1] is {3, 4, 5}, so a[1].length is 3."
  },
  {
    id: 65,
    syllabus: "icse",
    topic: "Methods & Constructors",
    question: "What is a method signature in Java?",
    options: [
      "Return type and method name",
      "Method name and parameter list (types and order)",
      "Access specifier and return type",
      "Method body only"
    ],
    answer: 1,
    explanation: "Java defines a method's signature as its name plus the number, types, and order of its parameters (return type is not part of the signature)."
  },
  {
    id: 66,
    syllabus: "icse",
    topic: "Methods & Constructors",
    question: "If a class defines a parameterized constructor and no default constructor, what happens on 'new MyClass();'?",
    options: [
      "Java supplies a default constructor anyway",
      "Compilation Error: no-arg constructor not found",
      "Runtime NullPointerException",
      "Fields are set to -1"
    ],
    answer: 1,
    explanation: "The compiler only generates a default no-arg constructor if the class defines NO constructors at all."
  },
  {
    id: 67,
    syllabus: "kerala",
    topic: "Java Architecture & JVM",
    question: "What is the role of the JIT (Just-In-Time) compiler inside the JVM?",
    options: [
      "Converts .java to .class",
      "Compiles frequently executed bytecode into native machine code at runtime for speed",
      "Checks syntax errors in the IDE",
      "Manages HTML templates"
    ],
    answer: 1,
    explanation: "The JIT compiler improves JVM performance by compiling hot bytecode paths into native machine instructions at runtime."
  },
  {
    id: 68,
    syllabus: "kerala",
    topic: "Input & Packages",
    question: "Which Scanner method reads an entire line of text including spaces?",
    options: ["next()", "nextLine()", "nextString()", "readLine()"],
    answer: 1,
    explanation: "Scanner.next() stops at whitespace, whereas Scanner.nextLine() reads the entire line up to the newline character."
  },
  {
    id: 69,
    syllabus: "kerala",
    topic: "Input & Packages",
    question: "Which class from java.io is commonly used with InputStreamReader for buffered character input?",
    options: ["Scanner", "BufferedReader", "PrintWriter", "FileOutputStream"],
    answer: 1,
    explanation: "BufferedReader (wrapping InputStreamReader(System.in)) reads text efficiently via readLine()."
  },
  {
    id: 70,
    syllabus: "kerala",
    topic: "Inheritance & Polymorphism",
    question: "Which statement is TRUE about Method Overriding in Java?",
    options: [
      "It happens within the same class with different parameters",
      "The subclass redefines a superclass method with the same name and parameter list",
      "Static methods can be overridden dynamically",
      "Private methods are inherited and overridden"
    ],
    answer: 1,
    explanation: "Method overriding occurs in a subclass when it provides a specific implementation for a method already defined in its parent class with the same signature."
  },
  {
    id: 71,
    syllabus: "kerala",
    topic: "Inheritance & Polymorphism",
    question: "In a subclass constructor, where must a call to super(...) be placed?",
    options: [
      "Anywhere in the constructor",
      "As the very first statement in the constructor",
      "As the last statement in the constructor",
      "Inside a catch block"
    ],
    answer: 1,
    explanation: "super(...) must be the first statement in a subclass constructor so the parent class state is initialized first."
  },
  {
    id: 72,
    syllabus: "kerala",
    topic: "Access Specifiers",
    question: "Which access specifier is the most restrictive in Java?",
    options: ["public", "protected", "default", "private"],
    answer: 3,
    explanation: "'private' members are accessible only within the same class."
  },
  {
    id: 73,
    syllabus: "kerala",
    topic: "Interfaces & Abstract Classes",
    question: "By default, all variables declared inside a Java interface are:",
    options: [
      "private and mutable",
      "public, static, and final",
      "protected and transient",
      "instance variables"
    ],
    answer: 1,
    explanation: "Interface fields are implicitly public static final constants."
  },
  {
    id: 74,
    syllabus: "kerala",
    topic: "Interfaces & Abstract Classes",
    question: "Can an abstract class have concrete (non-abstract) methods and constructors?",
    options: [
      "No, only abstract methods are allowed",
      "Yes, it can have both abstract and concrete methods as well as constructors",
      "Only concrete methods, no constructors",
      "Only static methods"
    ],
    answer: 1,
    explanation: "An abstract class can contain abstract methods, concrete methods, fields, and constructors (invoked by subclass constructors)."
  },
  {
    id: 75,
    syllabus: "kerala",
    topic: "Exception Handling",
    question: "Which class is the root superclass of all Exceptions and Errors in Java?",
    options: ["Exception", "RuntimeException", "Throwable", "ObjectError"],
    answer: 2,
    explanation: "java.lang.Throwable is the superclass of both Error and Exception."
  },
  {
    id: 76,
    syllabus: "kerala",
    topic: "Exception Handling",
    question: "Which of the following is an Unchecked (Runtime) Exception in Java?",
    options: ["IOException", "SQLException", "NullPointerException", "ClassNotFoundException"],
    answer: 2,
    explanation: "NullPointerException extends RuntimeException, so it is unchecked at compile time."
  },
  {
    id: 77,
    syllabus: "kerala",
    topic: "Static & Memory",
    question: "Can a static method directly access a non-static (instance) variable?",
    options: [
      "Yes, always",
      "No, a static method has no 'this' reference and needs an object instance",
      "Yes, if the variable is public",
      "Only inside main()"
    ],
    answer: 1,
    explanation: "Static methods belong to the class, not an object, so they cannot directly access instance variables without an object reference."
  },
  {
    id: 78,
    syllabus: "kerala",
    topic: "OOP Principles",
    question: "Which OOP concept allows a single interface or method name to represent different underlying forms?",
    options: ["Encapsulation", "Polymorphism", "Modularity", "Data Hiding"],
    answer: 1,
    explanation: "Polymorphism ('many forms') is achieved via method overloading (compile-time) and method overriding (runtime)."
  },
  {
    id: 79,
    syllabus: "icse",
    topic: "OOP Principles",
    question: "What is the process of hiding implementation details and showing only essential features to the user?",
    options: ["Abstraction", "Inheritance", "Instantiation", "Overloading"],
    answer: 0,
    explanation: "Abstraction focuses on what an object does rather than how it does it (achieved via abstract classes and interfaces)."
  },
  {
    id: 80,
    syllabus: "kerala",
    topic: "Arrays",
    question: "What is the output of the following enhanced for-each loop?",
    code: "int[] nums = {3, 6, 9};\nint total = 0;\nfor (int n : nums) total += n;\nSystem.out.println(total);",
    options: ["9", "18", "369", "Compilation Error"],
    answer: 1,
    explanation: "The enhanced for loop iterates through 3, 6, and 9, summing them to 18."
  }
];
