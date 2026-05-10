import express from 'express';
import prisma from '../prismaClient.js';

const router = express.Router();

// קבלת כל המטלות של תלמיד מסוים
router.get('/student/:studentId', async (req, res) => {
    const assignments = await prisma.studentTask.findMany({
        where: { studentId: Number(req.params.studentId) },
        include: { task: true },
    });
    res.json(assignments);
});

// שיוך מטלה לתלמיד
router.post('/', async (req, res) => {
    const { studentId, taskId } = req.body;
    const assignment = await prisma.studentTask.create({
        data: { studentId, taskId },
    });
    res.json(assignment);
});

// עדכון ציון לפי תלמיד + מטלה
router.put('/student/:studentId/task/:taskId', async (req, res) => {
    const { grade } = req.body;
    const assignment = await prisma.studentTask.updateMany({
        where: {
            studentId: Number(req.params.studentId),
            taskId: Number(req.params.taskId),
        },
        data: { grade },
    });
    res.json(assignment);
});

// מחיקת שיוך לפי תלמיד + מטלה
router.delete('/student/:studentId/task/:taskId', async (req, res) => {
    await prisma.studentTask.deleteMany({
        where: {
            studentId: Number(req.params.studentId),
            taskId: Number(req.params.taskId),
        },
    });
    res.json({ message: 'נמחק בהצלחה' });
});

export default router;