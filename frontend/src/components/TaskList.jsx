import { useState } from "react";
import API from "../api/axios";

export default function TaskList({ tasks, setTasks }) {

    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");

    const handleDelete = async (id) => {
        try {
            await API.delete(`/tasks/${id}`);

            setTasks(prev =>
                prev.filter(task => task._id !== id)
            );

        } catch (err) {
            console.error(err);
        }
    };

    const startEdit = (task) => {
        setEditingId(task._id);
        setEditTitle(task.title);
    };

    const handleUpdate = async (id) => {
        try {

            const res = await API.put(`/tasks/${id}`, {
                title: editTitle
            });

            setTasks(prev =>
                prev.map(task =>
                    task._id === id ? res.data : task
                )
            );

            setEditingId(null);
            setEditTitle("");

        } catch (err) {
            console.error(err);
        }
    };

    if (!tasks || tasks.length === 0) return <p>No tasks yet</p>;

    return (
        <ul>
            {tasks.map(task => (
                <li key={task._id}>

                    {editingId === task._id ? (

                        <>
                            <input
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                            />

                            <button onClick={() => handleUpdate(task._id)}>
                                Save
                            </button>

                            <button onClick={() => setEditingId(null)}>
                                Cancel
                            </button>
                        </>

                    ) : (

                        <>
                            {task.title}

                            <button onClick={() => startEdit(task)}>
                                Edit
                            </button>

                            <button onClick={() => handleDelete(task._id)}>
                                Delete
                            </button>
                        </>

                    )}

                </li>
            ))}
        </ul>
    );
}