const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');
const validateEnrollment = require('../middleware/validateEnrollment');


router.get('/courses', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('courses')
            .select('*');

        if (error) throw error;

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error', message: error.message });
    }
});


router.post('/enroll', validateEnrollment, async (req, res) => {
    const { student_name, course_id } = req.body;

    try {
        const { data, error } = await supabase
            .from('enrollments')
            .insert([{ student_name, course_id }])
            .select();

        if (error) throw error;

        res.status(201).json({
            message: 'Student enrolled successfully',
            data: data[0]
        });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error', message: error.message });
    }
});


router.get('/courses/:id/enrollments', async (req, res) => {
    const { id } = req.params;

    try {
        const { data, error } = await supabase
            .from('enrollments')
            .select('student_name, course_id')
            .eq('course_id', id);

        if (error) throw error;

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error', message: error.message });
    }
});

module.exports = router;
