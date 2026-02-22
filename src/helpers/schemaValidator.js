const { Validator } = require('jsonschema');
const v = new Validator();
const assert = require('assert');

const validateSchema = (response, schema) => {
    const result = v.validate(response, schema);

    if(result.valid) {
        console.log('Schema validation successful');
    } else {
        result.errors.forEach(error => {
            console.error(`Error: ${error.stack}`);
        });
        assert.fail(`Response Validation Failed`);
    }
    return result.valid;
}

module.exports = { validateSchema };
