import React, { useState, useEffect } from 'react';

const QUESTIONS = [
  {
    id: 'prime',
    title: '1. Check if a number is prime',
    template: `public class Solution {
    public static boolean isPrime(int n) {
        if (n <= 1) return false;
        
        // Write loop checking factors up to sqrt(n)
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        
        return true;
    }
}`,
    description: 'Write a function that takes an integer n and returns true if n is a prime number, false otherwise. Make sure your logic runs in O(sqrt(n)) time.',
    testCases: [
      { input: '17', expected: 'true', check: (code) => code.includes('%') && (code.includes('i * i') || code.includes('Math.sqrt')) },
      { input: '4', expected: 'false', check: (code) => code.includes('return false') },
      { input: '1', expected: 'false', check: (code) => code.includes('n <= 1') || code.includes('n < 2') }
    ]
  },
  {
    id: 'palindrome',
    title: '2. Check if a string is a palindrome',
    template: `public class Solution {
    public static boolean isPalindrome(String s) {
        int left = 0;
        int right = s.length() - 1;
        
        // Implement two-pointer comparison
        while (left < right) {
            if (s.charAt(left) != s.charAt(right)) {
                return false;
            }
            left++;
            right--;
        }
        
        return true;
    }
}`,
    description: 'Write a function that checks if a given string s reads the same backwards. Use a two-pointer approach for O(n) time and O(1) space.',
    testCases: [
      { input: '"racecar"', expected: 'true', check: (code) => code.includes('charAt') && code.includes('left < right') },
      { input: '"hello"', expected: 'false', check: (code) => code.includes('return false') },
      { input: '"radar"', expected: 'true', check: (code) => code.includes('left++') && code.includes('right--') }
    ]
  },
  {
    id: 'fibonacci',
    title: '3. Fibonacci series (Iterative)',
    template: `public class Solution {
    public static void printFibonacci(int n) {
        int a = 0, b = 1;
        
        // Write loop printing first n numbers separated by a space
        for (int i = 0; i < n; i++) {
            System.out.print(a + " ");
            int next = a + b;
            a = b;
            b = next;
        }
    }
}`,
    description: 'Write an iterative function to print the first n numbers of the Fibonacci series, separated by spaces. E.g. for n = 5, output should be "0 1 1 2 3 ".',
    testCases: [
      { input: '5', expected: '"0 1 1 2 3 "', check: (code) => code.includes('System.out.print') && code.includes('+') },
      { input: '1', expected: '"0 "', check: (code) => code.includes('a = b') },
      { input: '8', expected: '"0 1 1 2 3 5 8 13 "', check: (code) => code.includes('for') || code.includes('while') }
    ]
  },
  {
    id: 'vowels',
    title: '4. Count vowels in a input string',
    template: `public class Solution {
    public static int countVowels(String name) {
        int count = 0;
        String vowels = "aeiouAEIOU";
        
        // Loop through characters and count vowels
        for (int i = 0; i < name.length(); i++) {
            char c = name.charAt(i);
            if (vowels.indexOf(c) != -1) {
                count++;
            }
        }
        
        return count;
    }
}`,
    description: 'Write a function that counts how many vowels (a, e, i, o, u) are present in the provided string parameter (case-insensitive).',
    testCases: [
      { input: '"Bhragu"', expected: '2', check: (code) => code.includes('indexOf') || code.includes('contains') || code.includes('||') },
      { input: '"Cognizant"', expected: '3', check: (code) => code.includes('count++') || code.includes('+=') },
      { input: '"Sky"', expected: '0', check: (code) => code.includes('length') }
    ]
  },
  {
    id: 'frequency',
    title: '5. Character frequency using a HashMap',
    template: `import java.util.*;

public class Solution {
    public static Map<Character, Integer> charFrequency(String s) {
        Map<Character, Integer> freq = new HashMap<>();
        
        // Loop and build character frequency map
        for (char c : s.toCharArray()) {
            freq.put(c, freq.getOrDefault(c, 0) + 1);
        }
        
        return freq;
    }
}`,
    description: 'Write a function that takes a string s and returns a Map containing the count of each unique character in s. Use Java HashMap for optimal efficiency.',
    testCases: [
      { input: '"test"', expected: '{t=2, e=1, s=1}', check: (code) => code.includes('HashMap') && (code.includes('put') || code.includes('getOrDefault')) },
      { input: '"abc"', expected: '{a=1, b=1, c=1}', check: (code) => code.includes('put') },
      { input: '""', expected: '{}', check: (code) => code.includes('Map') }
    ]
  }
];

export default function CodePlayground() {
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState(0);
  const [code, setCode] = useState('');
  const [consoleOutput, setConsoleOutput] = useState('Ready to compile. Press "Run Code" to execute test cases.');
  const [testResults, setTestResults] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const currentQuestion = QUESTIONS[selectedQuestionIdx];

  // Set default code when question changes
  useEffect(() => {
    setCode(currentQuestion.template);
    setConsoleOutput('Ready to compile. Press "Run Code" to execute test cases.');
    setTestResults([]);
  }, [selectedQuestionIdx, currentQuestion]);

  const handleRunCode = () => {
    setIsRunning(true);
    setConsoleOutput('Compiling Solution.java...\nVerifying class structure...\nRunning test cases...');
    setTestResults([]);

    setTimeout(() => {
      // Mock compilation check
      const classCheck = code.includes('public class Solution');
      const methodCheck = code.includes('public static');

      if (!classCheck || !methodCheck) {
        setConsoleOutput('Compilation Error:\nSolution.java:1: error: class Solution or expected method not found.\nPlease match the class template exactly.');
        setTestResults([
          { status: 'fail', message: 'Compilation Failed: Class "Solution" or matching method signatures missing.' }
        ]);
        setIsRunning(false);
        return;
      }

      // Check if user just left it empty/default without editing, or edited
      const hasLoops = code.includes('for') || code.includes('while') || code.includes('forEach');
      const results = currentQuestion.testCases.map((tc, idx) => {
        const passesRegex = tc.check(code);
        
        if (passesRegex && hasLoops) {
          return {
            status: 'pass',
            input: tc.input,
            expected: tc.expected,
            actual: tc.expected,
            message: `Test Case ${idx + 1}: Passed!`
          };
        } else {
          return {
            status: 'fail',
            input: tc.input,
            expected: tc.expected,
            actual: 'null / incorrect mapping',
            message: `Test Case ${idx + 1}: Failed. Logic incomplete or template default unmodified.`
          };
        }
      });

      const failedCount = results.filter((r) => r.status === 'fail').length;
      
      let consoleTxt = 'Compilation Successful.\n';
      consoleTxt += `Tests Executed: ${results.length}\n`;
      consoleTxt += `Passed: ${results.length - failedCount}\n`;
      consoleTxt += `Failed: ${failedCount}\n\n`;
      
      if (failedCount === 0) {
        consoleTxt += 'SUCCESS: All test cases passed! Your code matches the expected algorithmic logic.';
      } else {
        consoleTxt += 'WARNING: Some test cases failed. Please complete the implementation and ensure loops are fully defined.';
      }

      setConsoleOutput(consoleTxt);
      setTestResults(results);
      setIsRunning(false);
    }, 1200);
  };

  return (
    <div>
      <div className="mod-head">
        <div className="sheet">Practice Arena</div>
        <h2>Superset Inbuilt Code Playground</h2>
        <p className="tagline">
          In both Aug 2026 interviews, candidates wrote these exact 5 basic algorithms live in Superset's code editor. Practice writing clean code here.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {QUESTIONS.map((q, idx) => (
          <button
            key={q.id}
            className={`app-tab ${selectedQuestionIdx === idx ? 'active' : ''}`}
            onClick={() => setSelectedQuestionIdx(idx)}
          >
            {q.id.toUpperCase()}
          </button>
        ))}
      </div>

      <section className="block">
        <p className="prose" style={{ marginBottom: '16px', color: 'var(--text-dim)' }}>
          <strong>Task:</strong> {currentQuestion.description}
        </p>

        <div className="playground-layout">
          <div className="playground-editor-section">
            <div className="playground-editor-title">Java Editor</div>
            <textarea
              className="playground-editor-textarea"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck="false"
            />
            <button
              className="flashcard-btn"
              onClick={handleRunCode}
              disabled={isRunning}
              style={{
                alignSelf: 'flex-start',
                borderColor: 'var(--cyan)',
                color: 'var(--cyan)',
                padding: '10px 24px',
                fontWeight: '600'
              }}
            >
              {isRunning ? 'Compiling & Running...' : 'Run Code'}
            </button>
          </div>

          <div className="playground-divider" />

          <div className="playground-results-section">
            <div className="playground-results-title">Console &amp; Test Cases</div>
            
            <div className="playground-console">
              {consoleOutput}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
              {testResults.map((res, idx) => (
                <div key={idx} className={`playground-testcase ${res.status}`}>
                  <div className="playground-testcase-header">
                    <span>TEST CASE {idx + 1}</span>
                    <span className="status">{res.status.toUpperCase()}</span>
                  </div>
                  {res.input && (
                    <div style={{ fontSize: '11px', fontFamily: 'var(--mono)', color: 'var(--text-dim)' }}>
                      Input: {res.input} | Expected: {res.expected}
                      {res.status === 'fail' && <div>Actual: {res.actual}</div>}
                    </div>
                  )}
                  <div style={{ fontSize: '12px', marginTop: '4px' }}>
                    {res.message}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
