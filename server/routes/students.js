import express from 'express';
import prisma from '../prismaClient.js';

const router = express.Router();

// קבלת כל התלמידים של מורה מסוים
router.get('/teacher/:teacherId', async (req, res) => {
    const students = await prisma.student.findMany({
        where: { teacherId: Number(req.params.teacherId) },
    });
    res.json(students);
});

// קבלת תלמיד לפי ID כולל המטלות שלו
router.get('/:id', async (req, res) => {
    const student = await prisma.student.findUnique({
        where: { id: Number(req.params.id) },
        include: {
            assignments: {
                include: { task: true },
            },
        },
    });
    res.json(student);
});

// הוספת תלמיד
router.post('/', async (req, res) => {
    const { name, class: className, phone, teacherId } = req.body;
    const student = await prisma.student.create({
        data: { name, class: className, phone, teacherId },
    });
    res.json(student);
});

// עדכון תלמיד
router.put('/:id', async (req, res) => {
    const { name, class: className, phone, teacherId } = req.body;
    const student = await prisma.student.update({
        where: { id: Number(req.params.id) },
        data: { name, class: className, phone, teacherId },
    });
    res.json(student);
});

// מחיקת תלמיד
router.delete('/:id', async (req, res) => {
    await prisma.student.delete({
        where: { id: Number(req.params.id) },
    });
    res.json({ message: 'נמחק בהצלחה' });
});

export default router;