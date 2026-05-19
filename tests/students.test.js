const request = require('supertest');
const app = require('../app');

require('dotenv').config();

const validStudent = {
    firstName: 'Іван',
    middleName: 'Петрович',
    lastName: 'Шевченко',
    groupId: 101,
    birthDate: '2005-03-15',
    address: 'вул. Хрещатик, 1',
    phoneNum: '380501234567',
};

describe('POST /students', () => {
    it('should create a student', async () => {
        const res = await request(app).post('/students').send(validStudent);
        expect(res.statusCode).toBe(201);
        expect(res.body.id).toBeDefined();
        expect(res.body.firstName).toBe(validStudent.firstName);
        expect(res.body.lastName).toBe(validStudent.lastName);
        expect(res.body.groupId).toBe(validStudent.groupId);
    });
});

describe('GET /students', () => {
    it('should return all students', async () => {
        await request(app).post('/students').send(validStudent);
        const res = await request(app).get('/students');
        expect(res.statusCode).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });
});

describe('GET /students/:id', () => {
    it('should return a student by id', async () => {
        const created = await request(app).post('/students').send(validStudent);
        const res = await request(app).get(`/students/${created.body.id}`);
        expect(res.statusCode).toBe(200);
        expect(res.body.firstName).toBe(validStudent.firstName);
    });

    it('should return 400 for invalid id', async () => {
        const res = await request(app).get('/students/invalid-id');
        expect(res.statusCode).toBe(400);
        expect(res.body.message).toBe('Invalid student id');
    });

    it('should return 404 for non-existent id', async () => {
        const res = await request(app).get('/students/507f1f77bcf86cd799439011');
        expect(res.statusCode).toBe(404);
        expect(res.body.message).toBe('Student not found');
    });
});

describe('PUT /students/:id', () => {
    it('should update a student', async () => {
        const created = await request(app).post('/students').send(validStudent);
        const res = await request(app)
            .put(`/students/${created.body.id}`)
            .send({ ...validStudent, firstName: 'Олена' });
        expect(res.statusCode).toBe(200);
        expect(res.body.firstName).toBe('Олена');
    });
});

describe('DELETE /students/:id', () => {
    it('should delete a student', async () => {
        const created = await request(app).post('/students').send(validStudent);
        const deleteRes = await request(app).delete(`/students/${created.body.id}`);
        expect(deleteRes.statusCode).toBe(204);
        const getRes = await request(app).get(`/students/${created.body.id}`);
        expect(getRes.statusCode).toBe(404);
    });
});
