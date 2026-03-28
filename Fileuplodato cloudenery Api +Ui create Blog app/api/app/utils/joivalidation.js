const Joi = require("joi");
const joiValidation = Joi.object({
  name: Joi.string().min(4).max(20).required(),
  password: Joi.string().min(6).max(9).optional(),
  about: Joi.string().required(),
  email: Joi.string().email({
    minDomainSegments: 2,
    tlds: { allow: ["com", "net", "in"] },
  }),
});
module.exports = {joiValidation}