import { useState, useEffect } from "react"
import { updateTask, addTask, removeTask } from "./api"

function Task({ studentId, task = {}, taskslist, setTskasList }) {

    const [taskData, setTaskData] = useState({ name: "", description: "", grade: "" })
    const [update, setUpdate] = useState(false)

    useEffect(() => {
        if (task.taskId) {
            setTaskData({
                name: task.task.name,
                description: task.task.description,
                grade: task.grade
            })
        } else {
            setUpdate(true)
        }
    }, [])

    const saveTask = async () => {
        if (task.taskId) {
            // עדכון מטלה קיימת
            await updateTask(studentId, task.taskId, taskData.grade, {
                name: taskData.name,
                description: taskData.description
            })
            const newTaskslist = taskslist.map((tsk) => {
                if (tsk.taskId === task.taskId) {
                    return { ...tsk, grade: taskData.grade }
                }
                return tsk
            })
            setTskasList(newTaskslist)
        } else {
            // הוספת מטלה חדשה
            const newTask = await addTask({
                name: taskData.name,
                description: taskData.description
            }, studentId)
            setTskasList([...taskslist, newTask])
        }
        setUpdate(false)
    }

    const cancelTask = () => {
        setUpdate(false)
    }

    const deleteTask = () => {
        removeTask(studentId, task.taskId)
        setTskasList(taskslist.filter((tsk) => tsk.taskId !== task.taskId))
    }

    return (
        <div>
            {update ? (
                <div>
                    <input type="text" placeholder="task name" value={taskData.name} onChange={(e) => setTaskData({ ...taskData, name: e.target.value })} />
                    <input type="text" placeholder="task description" value={taskData.description} onChange={(e) => setTaskData({ ...taskData, description: e.target.value })} />
                    <input type="text" placeholder="grade" value={taskData.grade} onChange={(e) => setTaskData({ ...taskData, grade: e.target.value })} />
                    <button onClick={saveTask}>save</button>
                    <button onClick={cancelTask}>cancel</button>
                </div>
            ) : (
                <div>
                    <p>task name: {task.task.name}</p>
                    <p>task description: {task.task.description}</p>
                    <p>grade: {task.grade}</p>
                    <button onClick={() => setUpdate(true)}>update task</button>
                    {task.taskId && <button onClick={deleteTask}>delete task</button>}
                </div>
            )}
        </div>
    )
}

export default Task