import { useState, useEffect, useContext } from "react";
import API from "../api/axios";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {

    const { user, logout } = useContext(AuthContext);

    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await API.get("/tasks");
            setTasks(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleTaskAdded = (task) => {
        setTasks(prev => [...prev, task]);
    };

    return (
        <div>

            <h2>Welcome, {user?.name}</h2>
            <button onClick={logout}>Logout</button>

            <TaskForm onTaskAdded={handleTaskAdded} />

            <TaskList
                tasks={tasks}
                setTasks={setTasks}
            />

        </div>
    );
}