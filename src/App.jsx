import React, { useState, useEffect } from "react";
import "./App.css";
import jsPDF from "jspdf";
export default function App() {
  const [progress, setProgress] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [currentWeek, setCurrentWeek] = useState(1);
  const [streak, setStreak] = useState(0);
  const [lastCheckedDate, setLastCheckedDate] = useState(null);


  // Weekly Plan
  const initialWeekData = {
    1: [
      { id: "w1-1", text: "Set up VS Code & GitHub", done: false },
      { id: "w1-2", text: "Learn JavaScript Basics", done: false },
      { id: "w1-3", text: "Practice array & object problems", done: false },
    ],
    2: [
      { id: "w2-1", text: "Learn DOM Manipulation", done: false },
      { id: "w2-2", text: "Build a To-do List App", done: false },
      { id: "w2-3", text: "Understand ES6 features", done: false },
    ],
    3: [
      { id: "w3-1", text: "Intro to React Components", done: false },
      { id: "w3-2", text: "Learn useState Hook", done: false },
      { id: "w3-3", text: "Make a Counter App", done: false },
    ],
  };

  // Daily Routine
  const initialDaily = [
    { id: "d1", text: "2 hrs → Learning new concepts", done: false },
    { id: "d2", text: "2 hrs → Coding/projects", done: false },
    { id: "d3", text: "30 min → Job applying/networking", done: false },
    { id: "d4", text: "Sunday = Revision + Project showcase", done: false },
  ];

  // State
  const [tasks, setTasks] = useState(initialWeekData);
  const [daily, setDaily] = useState(initialDaily);
  const [editingTask, setEditingTask] = useState(null);
  const [newTaskText, setNewTaskText] = useState("");

  // Load saved data
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    const savedDaily = localStorage.getItem("daily");
    const savedProgress = localStorage.getItem("progress");
    const savedStreak = localStorage.getItem("streak");
    const savedLastCheckedDate = localStorage.getItem("lastCheckedDate");

    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedDaily) setDaily(JSON.parse(savedDaily));
    if (savedProgress) setProgress(parseInt(savedProgress));
    if (savedStreak) setStreak(parseInt(savedStreak));
    if (savedLastCheckedDate) setLastCheckedDate(savedLastCheckedDate);
  }, []);

  // Save changes
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("daily", JSON.stringify(daily));
    localStorage.setItem("progress", progress.toString());
    localStorage.setItem("streak", streak.toString());
    if (lastCheckedDate) {
      localStorage.setItem("lastCheckedDate", lastCheckedDate);
    }
  }, [tasks, daily, progress, streak, lastCheckedDate]);

  // Toggle Weekly Task
  const toggleTask = (week, id) => {
    const updatedWeek = tasks[week].map((t) =>
      t.id === id ? { ...t, done: !t.done } : t
    );
    const newTasks = { ...tasks, [week]: updatedWeek };
    setTasks(newTasks);
    updateProgress(newTasks, daily);
  };

  // Toggle Daily Task
  const toggleDaily = (id) => {
    const updatedDaily = daily.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t
    );
    setDaily(updatedDaily);
    updateProgress(tasks, updatedDaily);

    // Streak Logic
    const today = new Date().toDateString();
    const completedToday = updatedDaily.some((t) => t.done);

    if (completedToday && lastCheckedDate !== today) {
      if (
        lastCheckedDate &&
        new Date(today) - new Date(lastCheckedDate) === 86400000
      ) {
        setStreak(streak + 1); // continued streak
      } else {
        setStreak(1); // new streak
      }
      setLastCheckedDate(today);
    }
  };

  // Update Progress %
  const updateProgress = (taskState, dailyState) => {
    const total =
      Object.values(taskState).flat().length + dailyState.length;
    const completed =
      Object.values(taskState).flat().filter((t) => t.done).length +
      dailyState.filter((t) => t.done).length;
    setProgress(Math.round((completed / total) * 100));
  };

  // Reset
  const resetProgress = () => {
    const resetTasks = {};
    for (let w in tasks) {
      resetTasks[w] = tasks[w].map((t) => ({ ...t, done: false }));
    }
    const resetDaily = daily.map((t) => ({ ...t, done: false }));
    setTasks(resetTasks);
    setDaily(resetDaily);
    setProgress(0);
    setStreak(0);
    setLastCheckedDate(null);
    localStorage.clear();
  };
const downloadPDF = () => {
  const doc = new jsPDF();
   alert("📥 PDF Download feature coming soon!");
  doc.setFontSize(18);
  doc.text("✅ Web Dev Fresher Progress Report", 20, 20);
  
  doc.setFontSize(12);
  let y = 40;
  
  tasks.forEach((task, index) => {
    const status = task.completed ? "✔️ Done" : "❌ Pending";
    doc.text(`${index + 1}. ${task.text} - ${status}`, 20, y);
    y += 10;
 
  });
  
  doc.save("Progress_Report.pdf");
};
  


  // Edit Task
  const editTask = (week, id, newText) => {
    const updatedWeek = tasks[week].map((t) =>
      t.id === id ? { ...t, text: newText } : t
    );
    setTasks({ ...tasks, [week]: updatedWeek });
    setEditingTask(null);
  };

  // Delete Task
  const deleteTask = (week, id) => {
    const updatedWeek = tasks[week].filter((t) => t.id !== id);
    setTasks({ ...tasks, [week]: updatedWeek });
  };

  // Add Task
  const addTask = (week) => {
    if (!newTaskText.trim()) return;
    const newTask = {
      id: `${week}-${Date.now()}`,
      text: newTaskText,
      done: false,
    };
    setTasks({ ...tasks, [week]: [...tasks[week], newTask] });
    setNewTaskText("");
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <header className="header">
        <h1 className="fade-in">📅 2-Month Web Dev Plan</h1>
        <div className="buttons">
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
          <button onClick={downloadPDF}>📥 Download Progress Report</button>
          <button onClick={resetProgress}>🔄 Reset</button>
        </div>
      </header>

      {/* Progress */}
      <section className="progress-section fade-in">
        <h2>Progress</h2>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p>{progress}% completed</p>
      </section>

      {/* 🔥 Streak Tracker */}
      <section className="streak fade-in">
        <h2>🔥 Streak: {streak} day{streak !== 1 ? "s" : ""}</h2>
        <p>Keep checking your daily activities to grow your streak!</p>
      </section>

      {/* Week Tabs */}
      <section className="tabs fade-in">
        {Object.keys(tasks).map((week) => (
          <button
            key={week}
            className={parseInt(week) === currentWeek ? "active" : ""}
            onClick={() => setCurrentWeek(parseInt(week))}
          >
            Week {week}
          </button>
        ))}
      </section>

      {/* Weekly Tasks */}
      <section className="tasks fade-in">
        <h2>Week {currentWeek} Checklist</h2>
        <ul>
          {tasks[currentWeek].map((task) => (
            <li key={task.id} className={task.done ? "done slide-in" : "slide-in"}>
              {editingTask === task.id ? (
                <input
                  type="text"
                  defaultValue={task.text}
                  onBlur={(e) => editTask(currentWeek, task.id, e.target.value)}
                  autoFocus
                />
              ) : (
                <label>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(currentWeek, task.id)}
                  />
                  {task.text}
                </label>
              )}
              <button onClick={() => setEditingTask(task.id)}>✏️</button>
              <button onClick={() => deleteTask(currentWeek, task.id)}>🗑️</button>
            </li>
          ))}
        </ul>
        <div className="add-task">
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="New Task..."
          />
          <button onClick={() => addTask(currentWeek)}>➕ Add</button>
        </div>
        
      </section>

      {/* Daily Routine */}
      <section className="tasks fade-in">
        <h2>✅ Daily Routine</h2>
        <ul>
          {daily.map((task) => (
            <li key={task.id} className={task.done ? "done slide-in" : "slide-in"}>
              <label>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleDaily(task.id)}
                />
                {task.text}
              </label>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
