"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { InteractiveCodePlayground } from "@/components/interactive-code-playground"
import { Code, Trophy, Clock, Target, Star, Filter, ArrowLeft } from "lucide-react"
import Link from "next/link"

const challenges = [
  {
    id: 1,
    title: "Todo List Component",
    description: "Build a functional todo list with add, delete, and toggle functionality",
    difficulty: "beginner",
    estimatedTime: "30 min",
    points: 100,
    tags: ["components", "state", "events"],
    category: "State Management",
    completed: false,
    initialCode: `import React, { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // TODO: Implement addTodo function
  const addTodo = () => {
    // Your code here
  };

  // TODO: Implement deleteTodo function
  const deleteTodo = (id) => {
    // Your code here
  };

  // TODO: Implement toggleTodo function
  const toggleTodo = (id) => {
    // Your code here
  };

  return (
    <div>
      <h2>Todo List</h2>
      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new todo..."
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul>
        {/* TODO: Render todo items */}
      </ul>
    </div>
  );
}

export default TodoList;`,
    solution: `import React, { useState } from 'react';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (inputValue.trim() !== '') {
      setTodos([...todos, {
        id: Date.now(),
        text: inputValue,
        completed: false
      }]);
      setInputValue('');
    }
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div>
      <h2>Todo List</h2>
      <div>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new todo..."
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            <span onClick={() => toggleTodo(todo.id)}>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;`,
    hints: [
      "Use the spread operator to add new todos to the existing array",
      "Each todo should have a unique id, text, and completed status",
      "Use the filter method to remove todos and map to update them",
      "Don't forget to clear the input after adding a todo",
    ],
    requirements: [
      "Add new todos when the Add button is clicked",
      "Delete todos when the Delete button is clicked",
      "Toggle todo completion when clicking on the text",
      "Clear input field after adding a todo",
      "Handle empty input validation",
    ],
  },
  {
    id: 2,
    title: "Counter with Custom Hook",
    description: "Create a reusable counter hook and use it in a component",
    difficulty: "intermediate",
    estimatedTime: "45 min",
    points: 150,
    tags: ["hooks", "custom-hooks", "reusability"],
    category: "Custom Hooks",
    completed: false,
    initialCode: `import React, { useState } from 'react';

// TODO: Create a custom useCounter hook
function useCounter(initialValue = 0) {
  // Your code here
}

function Counter() {
  // TODO: Use the custom hook
  
  return (
    <div>
      <h2>Counter: {/* Display count */}</h2>
      <button>Increment</button>
      <button>Decrement</button>
      <button>Reset</button>
    </div>
  );
}

export default Counter;`,
    solution: `import React, { useState } from 'react';

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

function Counter() {
  const { count, increment, decrement, reset } = useCounter(0);
  
  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Counter;`,
    hints: [
      "Custom hooks are just functions that use other hooks",
      "Return an object with the state and functions to modify it",
      "Use functional updates for state setters",
      "Remember to destructure the returned values in the component",
    ],
    requirements: [
      "Create a useCounter custom hook",
      "Hook should accept an initial value parameter",
      "Provide increment, decrement, and reset functions",
      "Use the hook in the Counter component",
      "Display the current count value",
    ],
  },
  {
    id: 3,
    title: "API Data Fetcher",
    description: "Build a component that fetches and displays data from an API with loading states",
    difficulty: "intermediate",
    estimatedTime: "60 min",
    points: 200,
    tags: ["api", "useEffect", "async", "loading"],
    category: "API Integration",
    completed: false,
    initialCode: `import React, { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // TODO: Implement fetchUsers function
  const fetchUsers = async () => {
    // Your code here
    // Use: https://jsonplaceholder.typicode.com/users
  };

  // TODO: Use useEffect to fetch data on component mount

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Users</h2>
      {/* TODO: Render user list */}
    </div>
  );
}

export default UserList;`,
    solution: `import React, { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Users</h2>
      <button onClick={fetchUsers}>Refresh</button>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <strong>{user.name}</strong> - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;`,
    hints: [
      "Use try-catch for error handling in async functions",
      "Set loading to true before the API call and false after",
      "Use useEffect with an empty dependency array to fetch on mount",
      "Handle both successful and error responses",
    ],
    requirements: [
      "Fetch users from the JSONPlaceholder API",
      "Show loading state while fetching",
      "Handle and display errors appropriately",
      "Display user name and email in a list",
      "Add a refresh button to refetch data",
    ],
  },
]

const categories = ["All", "State Management", "Custom Hooks", "API Integration", "Performance", "Testing"]
const difficulties = ["All", "beginner", "intermediate", "advanced"]

export default function CodingChallengesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedDifficulty, setSelectedDifficulty] = useState("All")
  const [selectedChallenge, setSelectedChallenge] = useState<number | null>(null)

  const filteredChallenges = challenges.filter((challenge) => {
    const categoryMatch = selectedCategory === "All" || challenge.category === selectedCategory
    const difficultyMatch = selectedDifficulty === "All" || challenge.difficulty === selectedDifficulty
    return categoryMatch && difficultyMatch
  })

  const difficultyColors = {
    beginner: "bg-green-500/10 text-green-500 border-green-500/20",
    intermediate: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    advanced: "bg-red-500/10 text-red-500 border-red-500/20",
  }

  if (selectedChallenge) {
    const challenge = challenges.find((c) => c.id === selectedChallenge)
    if (!challenge) return null

    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <Button variant="outline" onClick={() => setSelectedChallenge(null)} className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Challenges
            </Button>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold">{challenge.title}</h1>
                <p className="text-muted-foreground">{challenge.description}</p>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={difficultyColors[challenge.difficulty as keyof typeof difficultyColors]}>
                  {challenge.difficulty}
                </Badge>
                <Badge variant="outline">
                  <Trophy className="h-3 w-3 mr-1" />
                  {challenge.points} pts
                </Badge>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
              <InteractiveCodePlayground
                title={challenge.title}
                description={challenge.description}
                initialCode={challenge.initialCode}
                solution={challenge.solution}
                hints={challenge.hints}
                difficulty={challenge.difficulty as "beginner" | "intermediate" | "advanced"}
                tags={challenge.tags}
                challenge={`Complete this challenge to earn ${challenge.points} points!`}
              />
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {challenge.requirements.map((req, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <Target className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Challenge Info</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Difficulty</span>
                    <Badge className={difficultyColors[challenge.difficulty as keyof typeof difficultyColors]}>
                      {challenge.difficulty}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Estimated Time</span>
                    <span className="text-sm">{challenge.estimatedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Points</span>
                    <span className="text-sm font-semibold">{challenge.points}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Category</span>
                    <span className="text-sm">{challenge.category}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Link href="/assessments" className="text-muted-foreground hover:text-foreground">
              Assessments
            </Link>
            <span className="text-muted-foreground">/</span>
            <span>Coding Challenges</span>
          </div>
          <h1 className="text-3xl font-bold mb-4">React Coding Challenges</h1>
          <p className="text-muted-foreground mb-6">
            Practice your React skills with hands-on coding challenges that simulate real interview scenarios
          </p>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Category:</span>
              <div className="flex space-x-1">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium">Difficulty:</span>
              <div className="flex space-x-1">
                {difficulties.map((difficulty) => (
                  <Button
                    key={difficulty}
                    variant={selectedDifficulty === difficulty ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedDifficulty(difficulty)}
                  >
                    {difficulty === "All" ? "All" : difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Challenges Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChallenges.map((challenge) => (
            <Card
              key={challenge.id}
              className="border-border/50 hover:border-primary/50 transition-colors cursor-pointer"
              onClick={() => setSelectedChallenge(challenge.id)}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-lg">{challenge.title}</CardTitle>
                  <div className="flex items-center space-x-1">
                    <Badge className={difficultyColors[challenge.difficulty as keyof typeof difficultyColors]}>
                      {challenge.difficulty}
                    </Badge>
                    {challenge.completed && <Star className="h-4 w-4 text-yellow-500 fill-current" />}
                  </div>
                </div>
                <CardDescription className="text-base">{challenge.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {challenge.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{challenge.estimatedTime}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Trophy className="h-4 w-4" />
                      <span>{challenge.points} pts</span>
                    </span>
                  </div>

                  <Button className="w-full flex items-center space-x-2">
                    <Code className="h-4 w-4" />
                    <span>{challenge.completed ? "Review" : "Start Challenge"}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredChallenges.length === 0 && (
          <div className="text-center py-12">
            <Code className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-semibold mb-2">No challenges found</h3>
            <p className="text-muted-foreground">Try adjusting your filters to see more challenges.</p>
          </div>
        )}
      </div>
    </div>
  )
}
