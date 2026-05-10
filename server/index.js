import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import teachersRouter from './routes/teachers.js';
import studentsRouter from './routes/students.js';
import tasksRouter from './routes/tasks.js';
import studentTasksRouter from './routes/studentTasks.js';

dotenv.config();

const app = express();
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/teachers', teachersRouter);
app.use('/api/students', studentsRouter);
app.use('/api/tasks', tasksRouter);
app.use('/api/student-tasks', studentTasksRouter);

app.listen(8080, () => console.log('Server running on port 8080'));