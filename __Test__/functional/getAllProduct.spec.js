import { getRequest } from "../../src/helpers/request";

describe('Get All Products', () => {

    it('Should get All Products return be a array', async () => {
        const products = await getRequest('/products');
        expect(Array.isArray(products)).toBe(true);
    })
})