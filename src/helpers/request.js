import dotenv from 'dotenv';
import request from 'supertest';

dotenv.config();

export const getRequest = async (path) => {
    try {
        const response = await request(process.env.fakeStore)
            .get(path)
            .set('Accept', 'application/json; charset=utf-8')
            .expect('Content-Type', /json/)
            .expect(200);

        return response.body;
    } catch (error) {
        throw new Error(`Error in GET request: ${error.message}`);
    }
};