const { Validator } = require('jsonschema');
const v = new Validator();
const assert = require('assert');

export const validateSchema = (data, schema) => { //data == response | schema = contract
    const result = v.validate(data, schema);

    if(result.valid) {
        console.log('Schema validation successful');
    } else {
        throw new Error(`Schema validation failed`);
        result.errors.forEach(error => {
            console.error(`Error: ${error.stack}`);
        })
        assert.fail(`Response Validation Failed`)
    }
    return result.valid;
}
