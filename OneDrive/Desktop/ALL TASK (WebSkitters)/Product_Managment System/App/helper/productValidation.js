const Joi = require('joi');

const productValidation = Joi.object({
  name: Joi.string().min(3).max(100).required(),
  category: Joi.string().required(),
  description: Joi.string().min(10).required(),
});

module.exports = productValidation;  