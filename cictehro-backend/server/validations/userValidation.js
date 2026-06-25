const Joi = require('joi');

const userValidationSchema = Joi.object({
    username: Joi.string().required(),
    password: Joi.string().min(8).required(),
});

module.exports = { userValidationSchema };