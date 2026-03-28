const Joi = require("joi");
const signjoivalidation = Joi.object({
  password: Joi.string().min(6).max(9).required(),
  email: Joi.string().email({
    minDomainSegments: 2,
    tlds: { allow: ["com", "net", "in"] },
  }),
});
module.exports = { signjoivalidation };
