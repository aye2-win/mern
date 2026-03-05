import { useState } from "react";
import API from "../api/axios";

export default function TaskForm({ onTaskAdded }) {
    const [title, setTitle] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        try {
            const res = await API.post("/tasks", { title });
            if (onTaskAdded) onTaskAdded(res.data);
            setTitle("");
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="New Task" />
            <button type="submit">Add</button>
        </form>
    );
}