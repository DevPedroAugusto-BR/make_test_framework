import { getRequest } from "../../../src/helpers/request";
import { validateSchema } from "../../../src/helpers/schemaValidator";
const schema = require("../../../src/schema/products.schema.json");
import dotenv from 'dotenv';

dotenv.config();

describe('Contract: Get All Products', () => {
    let response;
    const path = '/products';

    beforeAll(async() => {
        response = await getRequest(path);
    })

    it('validateSchema Contract', () => {
        validateSchema(response, schema);
    })
})