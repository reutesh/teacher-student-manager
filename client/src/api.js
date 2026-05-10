const BASE_URL = 'http://localhost:8080/api';

// מורים
export const loginTeacher = async (name, idNumber) => {
    const res = await fetch(`${BASE_URL}/teachers/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, idNumber }),
    });
    return res.json();
};

// תלמידים
export const getStudentsByTeacher = async (teacherId) => {
    const res = await fetch(`${BASE_URL}/students/teacher/${teacherId}`);
    return res.json();
};

export const addStudent = async (student) => {
    console.log(student)
    const res = await fetch(`${BASE_URL}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
    });
    console.log(res)
    return res.json();
};

export const updateStudent = async (id, student) => {
    const res = await fetch(`${BASE_URL}/students/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
    });
    return res.json();
};

export const deleteStudent = async (id) => {
    const res = await fetch(`${BASE_URL}/students/${id}`, {
        method: 'DELETE',
    });
    return res.json();
};

// מטלות
export const getTasks = async () => {
    const res = await fetch(`${BASE_URL}/tasks`);
    return res.json();
};

export const addTask = async (task, studentId) => {
    const res = await fetch(`${BASE_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task),
    });
    const newTask = await res.json();
    const res2 = await fetch(`${BASE_URL}/student-tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: studentId, taskId: newTask.id }),
    });
    return res2.json();
};

export const updateTask = async (studentId, taskId, grade, task) => {
    const res = await fetch(`${BASE_URL}/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task),
    });
    const res2 = await fetch(`${BASE_URL}/student-tasks/student/${studentId}/task/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ grade }),
    });
    return res2.json();
};

export const deleteTask = async (id) => {
    const res = await fetch(`${BASE_URL}/tasks/${id}`, {
        method: 'DELETE',
    });
    return res.json();
};

// תלמיד מטלה
export const getStudentTasks = async (studentId) => {
    const res = await fetch(`${BASE_URL}/student-tasks/student/${studentId}`);
    return res.json();
};

export const removeTask = async (studentId, taskId) => {
    const res = await fetch(`${BASE_URL}/student-tasks/student/${studentId}/task/${taskId}`, {
        method: 'DELETE',
    });
    return res.json();
};