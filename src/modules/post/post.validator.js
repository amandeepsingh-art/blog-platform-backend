import Joi from "joi";

export const validatePostData = (data) => {
    const { error } = Joi.object({
        title: Joi.string().required(),
        content: Joi.string().required(),
        author: Joi.string().required()
    }).validate(data);
    return { error: error ? error.message : null };
};