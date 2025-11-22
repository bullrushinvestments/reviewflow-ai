import React, { useState, useEffect, useCallback } from 'react';

interface TestQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

interface WriteTestsProps {
  initialTests?: TestQuestion[];
  onSave: (tests: TestQuestion[]) => void;
  onError?: (error: string) => void;
}

const WriteTests: React.FC<WriteTestsProps> = ({ initialTests = [], onSave, onError }) => {
  const [tests, setTests] = useState<TestQuestion[]>(initialTests);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (onError && error) {
      onError(error);
    }
  }, [error, onError]);

  const handleAddTest = useCallback(() => {
    setTests((prevTests) => [
      ...prevTests,
      {
        id: crypto.randomUUID(),
        question: '',
        options: ['', '', '', ''],
        correctAnswer: '',
      },
    ]);
  }, []);

  const handleRemoveTest = useCallback((id: string) => {
    setTests((prevTests) => prevTests.filter((test) => test.id !== id));
  }, []);

  const handleQuestionChange = useCallback(
    (id: string, question: string) => {
      setTests((prevTests) =>
        prevTests.map((test) => (test.id === id ? { ...test, question } : test))
      );
    },
    []
  );

  const handleOptionChange = useCallback(
    (id: string, index: number, option: string) => {
      setTests((prevTests) =>
        prevTests.map((test) => {
          if (test.id === id) {
            const newOptions = [...test.options];
            newOptions[index] = option;
            return { ...test, options: newOptions };
          }
          return test;
        })
      );
    },
    []
  );

  const handleCorrectAnswerChange = useCallback(
    (id: string, correctAnswer: string) => {
      setTests((prevTests) =>
        prevTests.map((test) => (test.id === id ? { ...test, correctAnswer } : test))
      );
    },
    []
  );

  const handleSaveTests = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await onSave(tests);
    } catch (e: any) {
      setError(e.message || 'Failed to save tests.');
    } finally {
      setLoading(false);
    }
  }, [onSave, tests]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Write Tests</h1>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
        <strong className="font-bold">Error!</strong>
        <span className="block sm:inline">{error}</span>
      </div>}

      {tests.map((test) => (
        <div key={test.id} className="mb-4 p-4 border rounded shadow-md">
          <label htmlFor={`question-${test.id}`} className="block text-gray-700 text-sm font-bold mb-2">
            Question:
          </label>
          <input
            type="text"
            id={`question-${test.id}`}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-2"
            value={test.question}
            onChange={(e) => handleQuestionChange(test.id, e.target.value)}
            aria-label={`Question for test ${test.id}`}
          />

          <label className="block text-gray-700 text-sm font-bold mb-2">
            Options:
          </label>
          {test.options.map((option, index) => (
            <div key={index} className="mb-2">
              <input
                type="text"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                value={option}
                onChange={(e) => handleOptionChange(test.id, index, e.target.value)}
                aria-label={`Option ${index + 1} for test ${test.id}`}
              />
            </div>
          ))}

          <label htmlFor={`correctAnswer-${test.id}`} className="block text-gray-700 text-sm font-bold mb-2">
            Correct Answer:
          </label>
          <input
            type="text"
            id={`correctAnswer-${test.id}`}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-2"
            value={test.correctAnswer}
            onChange={(e) => handleCorrectAnswerChange(test.id, e.target.value)}
            aria-label={`Correct answer for test ${test.id}`}
          />

          <button
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            onClick={() => handleRemoveTest(test.id)}
          >
            Remove Test
          </button>
        </div>
      ))}

      <button
        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mb-4"
        onClick={handleAddTest}
      >
        Add Test
      </button>

      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        onClick={handleSaveTests}
        disabled={loading}
      >
        {loading ? 'Saving...' : 'Save Tests'}
      </button>
    </div>
  );
};

export default WriteTests;

import React, { useState, useEffect, useCallback } from 'react';

interface TestQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

interface WriteTestsProps {
  initialTests?: TestQuestion[];
  onSave: (tests: TestQuestion[]) => void;
  onError?: (error: string) => void;
}

const WriteTests: React.FC<WriteTestsProps> = ({ initialTests = [], onSave, onError }) => {
  const [tests, setTests] = useState<TestQuestion[]>(initialTests);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (onError && error) {
      onError(error);
    }
  }, [error, onError]);

  const handleAddTest = useCallback(() => {
    setTests((prevTests) => [
      ...prevTests,
      {
        id: crypto.randomUUID(),
        question: '',
        options: ['', '', '', ''],
        correctAnswer: '',
      },
    ]);
  }, []);

  const handleRemoveTest = useCallback((id: string) => {
    setTests((prevTests) => prevTests.filter((test) => test.id !== id));
  }, []);

  const handleQuestionChange = useCallback(
    (id: string, question: string) => {
      setTests((prevTests) =>
        prevTests.map((test) => (test.id === id ? { ...test, question } : test))
      );
    },
    []
  );

  const handleOptionChange = useCallback(
    (id: string, index: number, option: string) => {
      setTests((prevTests) =>
        prevTests.map((test) => {
          if (test.id === id) {
            const newOptions = [...test.options];
            newOptions[index] = option;
            return { ...test, options: newOptions };
          }
          return test;
        })
      );
    },
    []
  );

  const handleCorrectAnswerChange = useCallback(
    (id: string, correctAnswer: string) => {
      setTests((prevTests) =>
        prevTests.map((test) => (test.id === id ? { ...test, correctAnswer } : test))
      );
    },
    []
  );

  const handleSaveTests = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await onSave(tests);
    } catch (e: any) {
      setError(e.message || 'Failed to save tests.');
    } finally {
      setLoading(false);
    }
  }, [onSave, tests]);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Write Tests</h1>

      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
        <strong className="font-bold">Error!</strong>
        <span className="block sm:inline">{error}</span>
      </div>}

      {tests.map((test) => (
        <div key={test.id} className="mb-4 p-4 border rounded shadow-md">
          <label htmlFor={`question-${test.id}`} className="block text-gray-700 text-sm font-bold mb-2">
            Question:
          </label>
          <input
            type="text"
            id={`question-${test.id}`}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-2"
            value={test.question}
            onChange={(e) => handleQuestionChange(test.id, e.target.value)}
            aria-label={`Question for test ${test.id}`}
          />

          <label className="block text-gray-700 text-sm font-bold mb-2">
            Options:
          </label>
          {test.options.map((option, index) => (
            <div key={index} className="mb-2">
              <input
                type="text"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                value={option}
                onChange={(e) => handleOptionChange(test.id, index, e.target.value)}
                aria-label={`Option ${index + 1} for test ${test.id}`}
              />
            </div>
          ))}

          <label htmlFor={`correctAnswer-${test.id}`} className="block text-gray-700 text-sm font-bold mb-2">
            Correct Answer:
          </label>
          <input
            type="text"
            id={`correctAnswer-${test.id}`}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-2"
            value={test.correctAnswer}
            onChange={(e) => handleCorrectAnswerChange(test.id, e.target.value)}
            aria-label={`Correct answer for test ${test.id}`}
          />

          <button
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            onClick={() => handleRemoveTest(test.id)}
          >
            Remove Test
          </button>
        </div>
      ))}

      <button
        className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mb-4"
        onClick={handleAddTest}
      >
        Add Test
      </button>

      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        onClick={handleSaveTests}
        disabled={loading}
      >
        {loading ? 'Saving...' : 'Save Tests'}
      </button>
    </div>
  );
};

export default WriteTests;