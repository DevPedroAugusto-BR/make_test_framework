import { getRequest } from "../../src/helpers/request";

describe('Get a single Product', () => {

    let router = '/products/';
    let productId = 1;

    it('Should get a single product return be a object', async () => {
        const product = await getRequest(`${router}${productId}`);
        expect(typeof product).toBe('object');

        console.log(product);
    })
})