/**
 * Java Practicals & Board Programs (ICSE & Kerala SCERT)
 */
const PRACTICAL_PROGRAMS = [
  {
    id: "p1",
    syllabus: "icse",
    topic: "Number Programs",
    title: "1. Palindrome Number Checker",
    aim: "Write a Java program to accept an integer and check whether it is a Palindrome number (reads the same forwards and backwards, e.g., 121).",
    code: `import java.util.Scanner;

public class PalindromeNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int num = sc.nextInt();

        int original = num, rev = 0;
        while (num > 0) {
            int digit = num % 10;
            rev = rev * 10 + digit;
            num /= 10;
        }

        if (original == rev)
            System.out.println(original + " is a Palindrome Number.");
        else
            System.out.println(original + " is NOT a Palindrome Number.");
    }
}`,
    sampleInput: "121",
    sampleOutput: "121 is a Palindrome Number.",
    viva: "Uses % 10 to extract the last digit and / 10 to remove it. Time complexity: O(log10 n)."
  },
  {
    id: "p2",
    syllabus: "icse",
    topic: "Number Programs",
    title: "2. Armstrong Number (3-Digit)",
    aim: "Write a Java program to check whether a number is an Armstrong number (sum of cubes of its digits equals the number itself, e.g., 153).",
    code: `import java.util.Scanner;

public class ArmstrongNumber {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a 3-digit number: ");
        int num = sc.nextInt();

        int temp = num, sum = 0;
        while (temp > 0) {
            int d = temp % 10;
            sum += d * d * d;
            temp /= 10;
        }

        if (sum == num)
            System.out.println(num + " is an Armstrong Number.");
        else
            System.out.println(num + " is NOT an Armstrong Number.");
    }
}`,
    sampleInput: "153",
    sampleOutput: "153 is an Armstrong Number.",
    viva: "1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153. Other 3-digit Armstrong numbers: 370, 371, 407."
  },
  {
    id: "p3",
    syllabus: "icse",
    topic: "Number Programs",
    title: "3. Spy & Niven (Harshad) Number",
    aim: "Check if a number is a Spy Number (sum of digits == product of digits, e.g., 1124) and a Niven Number (divisible by sum of its digits).",
    code: `import java.util.Scanner;

public class SpyAndNiven {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int temp = n, sum = 0, prod = 1;
        while (temp > 0) {
            int d = temp % 10;
            sum += d;
            prod *= d;
            temp /= 10;
        }

        System.out.println("Spy Number: " + (sum == prod));
        System.out.println("Niven Number: " + (sum != 0 && n % sum == 0));
    }
}`,
    sampleInput: "1124",
    sampleOutput: "Spy Number: true\nNiven Number: true",
    viva: "For 1124: sum = 1+1+2+4 = 8, product = 1*1*2*4 = 8, and 1124 % 8 == 0."
  },
  {
    id: "p4",
    syllabus: "icse",
    topic: "Arrays & Sorting",
    title: "4. Bubble Sort (Ascending Order)",
    aim: "Accept 10 integers in a 1D array and sort them in ascending order using the Bubble Sort technique.",
    code: `import java.util.Scanner;

public class BubbleSortDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[] arr = new int[5];
        System.out.println("Enter 5 integers:");
        for (int i = 0; i < arr.length; i++) {
            arr[i] = sc.nextInt();
        }

        for (int i = 0; i < arr.length - 1; i++) {
            for (int j = 0; j < arr.length - 1 - i; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }

        System.out.print("Sorted Array: ");
        for (int x : arr) System.out.print(x + " ");
    }
}`,
    sampleInput: "45 12 89 3 27",
    sampleOutput: "Sorted Array: 3 12 27 45 89",
    viva: "Bubble sort compares adjacent elements and swaps if out of order. Worst-case complexity is O(n^2)."
  },
  {
    id: "p5",
    syllabus: "icse",
    topic: "Arrays & Searching",
    title: "5. Binary Search on Sorted Array",
    aim: "Search for a target key in a sorted 1D integer array using Binary Search.",
    code: `import java.util.Scanner;

public class BinarySearchDemo {
    public static void main(String[] args) {
        int[] arr = {5, 12, 23, 34, 45, 56, 67, 78};
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter element to search: ");
        int key = sc.nextInt();

        int low = 0, high = arr.length - 1, pos = -1;
        while (low <= high) {
            int mid = (low + high) / 2;
            if (arr[mid] == key) {
                pos = mid;
                break;
            } else if (key > arr[mid]) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }

        if (pos != -1)
            System.out.println("Found at index: " + pos);
        else
            System.out.println("Element not found.");
    }
}`,
    sampleInput: "45",
    sampleOutput: "Found at index: 4",
    viva: "Precondition: the array MUST be sorted. Time complexity: O(log n)."
  },
  {
    id: "p6",
    syllabus: "icse",
    topic: "String Handling",
    title: "6. Vowel, Consonant & Word Counter",
    aim: "Accept a sentence and count the number of vowels, consonants, digits, and words.",
    code: `import java.util.Scanner;

public class StringStats {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String str = sc.nextLine().trim();

        int vowels = 0, consonants = 0, digits = 0, words = str.isEmpty() ? 0 : 1;
        for (int i = 0; i < str.length(); i++) {
            char ch = Character.toLowerCase(str.charAt(i));
            if ("aeiou".indexOf(ch) != -1) {
                vowels++;
            } else if (ch >= 'a' && ch <= 'z') {
                consonants++;
            } else if (Character.isDigit(ch)) {
                digits++;
            } else if (ch == ' ' && i > 0 && str.charAt(i - 1) != ' ') {
                words++;
            }
        }

        System.out.println("Vowels: " + vowels);
        System.out.println("Consonants: " + consonants);
        System.out.println("Digits: " + digits);
        System.out.println("Words: " + words);
    }
}`,
    sampleInput: "Java 17 is fun",
    sampleOutput: "Vowels: 4\nConsonants: 5\nDigits: 2\nWords: 4",
    viva: "Uses Character.toLowerCase(), indexOf(), and Character.isDigit() from java.lang."
  },
  {
    id: "p7",
    syllabus: "icse",
    topic: "String Handling",
    title: "7. Pig Latin Word Converter",
    aim: "Convert an uppercase word into Pig Latin (move characters before the first vowel to the end and append 'AY').",
    code: `import java.util.Scanner;

public class PigLatin {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a word: ");
        String word = sc.next().toUpperCase();

        int firstVowel = -1;
        for (int i = 0; i < word.length(); i++) {
            char ch = word.charAt(i);
            if ("AEIOU".indexOf(ch) != -1) {
                firstVowel = i;
                break;
            }
        }

        String pigLatin = (firstVowel == -1)
                ? word + "AY"
                : word.substring(firstVowel) + word.substring(0, firstVowel) + "AY";

        System.out.println("Pig Latin: " + pigLatin);
    }
}`,
    sampleInput: "TROUBLE",
    sampleOutput: "Pig Latin: OUBLETRAY",
    viva: "Tests substring(start) and substring(start, end) string slicing."
  },
  {
    id: "p8",
    syllabus: "icse",
    topic: "OOP & Constructors",
    title: "8. Constructor & Method Overloading",
    aim: "Demonstrate constructor overloading and area() method overloading for Circle and Rectangle.",
    code: `public class ShapeArea {
    double r, l, b;

    ShapeArea(double radius) {
        r = radius;
    }

    ShapeArea(double length, double breadth) {
        l = length;
        b = breadth;
    }

    double area(double radius) {
        return 3.14159 * radius * radius;
    }

    double area(double length, double breadth) {
        return length * breadth;
    }

    public static void main(String[] args) {
        ShapeArea c = new ShapeArea(5.0);
        ShapeArea rect = new ShapeArea(4.0, 6.0);
        System.out.println("Circle Area: " + c.area(c.r));
        System.out.println("Rectangle Area: " + rect.area(rect.l, rect.b));
    }
}`,
    sampleInput: "None (hardcoded 5.0 and 4.0 x 6.0)",
    sampleOutput: "Circle Area: 78.53975\nRectangle Area: 24.0",
    viva: "Compile-time polymorphism: constructors and methods share names but differ in parameter lists."
  },
  {
    id: "p9",
    syllabus: "kerala",
    topic: "2D Arrays / Matrices",
    title: "9. 2D Matrix Row & Column Sum",
    aim: "Read a 3x3 matrix and display the sum of each row and each column.",
    code: `import java.util.Scanner;

public class MatrixRowColSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int[][] m = new int[3][3];

        System.out.println("Enter 9 elements of 3x3 matrix:");
        for (int i = 0; i < 3; i++)
            for (int j = 0; j < 3; j++)
                m[i][j] = sc.nextInt();

        for (int i = 0; i < 3; i++) {
            int rowSum = 0, colSum = 0;
            for (int j = 0; j < 3; j++) {
                rowSum += m[i][j];
                colSum += m[j][i];
            }
            System.out.println("Row " + (i + 1) + " Sum = " + rowSum + ", Col " + (i + 1) + " Sum = " + colSum);
        }
    }
}`,
    sampleInput: "1 2 3 4 5 6 7 8 9",
    sampleOutput: "Row 1 Sum = 6, Col 1 Sum = 12\nRow 2 Sum = 15, Col 2 Sum = 15\nRow 3 Sum = 24, Col 3 Sum = 18",
    viva: "m[i][j] traverses row-wise; m[j][i] traverses column-wise."
  },
  {
    id: "p10",
    syllabus: "kerala",
    topic: "Inheritance & Polymorphism",
    title: "10. Single Inheritance & Method Overriding",
    aim: "Create a base class Student and subclass Result using super() and method overriding.",
    code: `class Student {
    String name;
    int roll;

    Student(String name, int roll) {
        this.name = name;
        this.roll = roll;
    }

    void display() {
        System.out.println("Roll: " + roll + ", Name: " + name);
    }
}

class Result extends Student {
    int marks;

    Result(String name, int roll, int marks) {
        super(name, roll);
        this.marks = marks;
    }

    @Override
    void display() {
        super.display();
        System.out.println("Marks: " + marks + " | Status: " + (marks >= 40 ? "PASS" : "FAIL"));
    }

    public static void main(String[] args) {
        Result r = new Result("Ananya", 101, 88);
        r.display();
    }
}`,
    sampleInput: "None (Ananya, 101, 88)",
    sampleOutput: "Roll: 101, Name: Ananya\nMarks: 88 | Status: PASS",
    viva: "super(name, roll) invokes the parent constructor; super.display() calls the overridden parent method."
  },
  {
    id: "p11",
    syllabus: "kerala",
    topic: "Exception Handling",
    title: "11. Try-Catch-Finally Exception Handling",
    aim: "Demonstrate handling ArithmeticException and ArrayIndexOutOfBoundsException with a finally block.",
    code: `public class ExceptionDemo {
    public static void main(String[] args) {
        int[] nums = {10, 20, 30};
        try {
            int res = nums[1] / 0;
            System.out.println("Result: " + res);
        } catch (ArithmeticException e) {
            System.out.println("Caught Error: Division by zero is not allowed.");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Caught Error: Invalid array index.");
        } finally {
            System.out.println("Finally block executed: Cleanup complete.");
        }
    }
}`,
    sampleInput: "None",
    sampleOutput: "Caught Error: Division by zero is not allowed.\nFinally block executed: Cleanup complete.",
    viva: "Specific catch blocks should precede general ones; finally always executes."
  },
  {
    id: "p12",
    syllabus: "kerala",
    topic: "Interfaces & Abstract Classes",
    title: "12. Interface Implementation (Multiple Inheritance)",
    aim: "Demonstrate implementing an interface in Java to compute perimeter and area.",
    code: `interface Polygon {
    double getArea();
    double getPerimeter();
}

class Rectangle implements Polygon {
    double l, b;

    Rectangle(double l, double b) {
        this.l = l;
        this.b = b;
    }

    public double getArea() { return l * b; }
    public double getPerimeter() { return 2 * (l + b); }

    public static void main(String[] args) {
        Polygon p = new Rectangle(5, 3);
        System.out.println("Area = " + p.getArea());
        System.out.println("Perimeter = " + p.getPerimeter());
    }
}`,
    sampleInput: "5, 3",
    sampleOutput: "Area = 15.0\nPerimeter = 16.0",
    viva: "Interface methods are implicitly public; implementing classes must declare them public."
  }
];
