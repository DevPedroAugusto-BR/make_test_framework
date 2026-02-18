import { stat } from '@babel/core/lib/gensync-utils/fs';
import dotenv from 'dotenv';

dotenv.config();

const request = require('supertest');

export const getRequest = async (path) => {
    try {
        const response = await request(process.env.baseUrl).get(path)
        .set('Accept', 'application/json; charset=utf-8')
        .expect('Content-Type', 'application/json')
        .expect(response.status == 200);

        return response.body;
    } catch (error) {
        throw new Error(`Error in GET request: ${error.message}`);
    }
}