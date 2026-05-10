import express from 'express';
import prisma from '../prismaClient.js';

const router = express.Router();

// התחברות מורה לפי שם + תעודת זהות
router.post('/login', async (req, res) => {
    const { name, idNumber } = req.body;

    const teacher = await prisma.teacher.findFirst({
        where: { name, idNumber },
        include: { students: true },
    });

    if (!teacher) {
        return res.status(401).json({ message: 'שם או תעודת זהות שגויים' });
    }

    res.json(teacher);
});

// קבלת מורה לפי ID כולל התלמידים שלו
router.get('/:id', async (req, res) => {
    const teacher = await prisma.teacher.findUnique({
        where: { id: Number(req.params.id) },
        include: { students: true },
    });
    res.json(teacher);
});

// הוספת מורה
router.post('/', async (req, res) => {
    const { name, idNumber } = req.body;
    const teacher = await prisma.teacher.create({
        data: { name, idNumber },
    });
    res.json(teacher);
});

// עדכון מורה
router.put('/:id', async (req, res) => {
    const { name, idNumber } = req.body;
    const teacher = await prisma.teacher.update({
        where: { id: Number(req.params.id) },
        data: { name, idNumber },
    });
    res.json(teacher);
});

// מחיקת מורה
router.delete('/:id', async (req, res) => {
    await prisma.teacher.delete({
        where: { id: Number(req.params.id) },
    });
    res.json({ message: 'נמחק בהצלחה' });
});

export default router;