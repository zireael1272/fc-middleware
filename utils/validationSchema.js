const yup = require("yup");

const TITLE_TASK_VALIDARION_SCHEMA = yup.string().trim().required().min(3).max(100);
const DATE_VALIDATION_SCHEMA = yup
  .string()
  .required()
  .matches(/^\d{4}-\d{2}-\d{2}$/, "Date must have be format YYYY-MM-DD");

module.exports.CREATE_TASK_VALIDATION_SCHEMA = yup.object({
  body: TITLE_TASK_VALIDARION_SCHEMA,
  deadline: DATE_VALIDATION_SCHEMA,
});

module.exports.UPDATE_TASK_VALIDATION_SCHEMA = yup
  .object({
    body: TITLE_TASK_VALIDARION_SCHEMA,
    deadline: DATE_VALIDATION_SCHEMA,
    isDone: yup.boolean(),
  })
  .noUnknown();
