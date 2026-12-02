import { useMemo, useReducer, useState } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskSummary from "./components/TaskSummary";

import "./App.css";

const initialTasks = [
    {
        id: 1,
        title: "Complete assignment",
        priority: "High",
        completed: false
    },
    {
        id: 2,
        title: "Study React",
        priority: "Medium",
        completed: true
    }
];

function taskReducer(state, action) {
    switch (action.type) {

        case "add":
            return [
                ...state,
                {
                    ...action.task,
                    id: Date.now(),
                    completed: false
                }
            ];

        case "toggle":
            return state.map(task =>
                task.id === action.id
                    ? {
                        ...task,
                        completed: !task.completed
                    }
                    : task
            );

        case "delete":
            return state.filter(
                task => task.id !== action.id
            );

        default:
            return state;
    }
}

export default function App() {
    const [tasks, dispatch] = useReducer(
        taskReducer,
        initialTasks
    );

    const [filter, setFilter] = useState("All");

    const visibleTasks = useMemo(() => {
        return tasks.filter(task =>
            filter === "All" ||
            (filter === "Completed"
                ? task.completed
                : !task.completed)
        );
    }, [tasks, filter]);

    return (
        <main className="container">
            <h1>Task Manager</h1>

            <TaskForm
                onAddTask={task =>
                    dispatch({ type: "add", task })
                }
            />

            <TaskSummary tasks={tasks} />

            <nav>
                {["All", "Pending", "Completed"].map(item => (
                    <button
                        key={item}
                        onClick={() => setFilter(item)}
                    >
                        {item}
                    </button>
                ))}
            </nav>

            <TaskList
                tasks={visibleTasks}
                onToggle={id =>
                    dispatch({ type: "toggle", id })
                }
                onDelete={id =>
                    dispatch({ type: "delete", id })
                }
            />
        </main>
    );
}