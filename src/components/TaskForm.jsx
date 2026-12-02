import { useState } from "react";

export default function TaskForm({ onAddTask }) {
    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("Medium");

    function handleSubmit(event) {
        event.preventDefault();

        const cleanTitle = title.trim();

        if (!cleanTitle) return;

        onAddTask({
            title: cleanTitle,
            priority
        });

        setTitle("");
        setPriority("Medium");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="Enter task"
            />

            <select
                value={priority}
                onChange={e => setPriority(e.target.value)}
            >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
            </select>

            <button type="submit">Add Task</button>
        </form>
    );
}