import express from 'express';
import prisma from '../prismaClient.js';

const router = express.Router();

// קבלת כל המטלות
router.get('/', async (req, res) => {
    const tasks = await prisma.task.findMany();
    res.json(tasks);
});

// קבלת מטלה לפי ID כולל התלמידים שהוגשו
router.get('/:id', async (req, res) => {
    const task = await prisma.task.findUnique({
        where: { id: Number(req.params.id) },
        include: {
            students: {
                include: { student: true },
            },
        },
    });
    res.json(task);
});

// הוספת מטלה
router.post('/', async (req, res) => {
    const { name, description } = req.body;
    const task = await prisma.task.create({
        data: { name, description },
    });
    res.json(task);
});

// עדכון מטלה
router.put('/:id', async (req, res) => {
    const { name, description } = req.body;
    const task = await prisma.task.update({
        where: { id: Number(req.params.id) },
        data: { name, description },
    });
    res.json(task);
});

// מחיקת מטלה
router.delete('/:id', async (req, res) => {
    await prisma.task.delete({
        where: { id: Number(req.params.id) },
    });
    res.json({ message: 'נמחק בהצלחה' });
});

export default router;