import Post from "../../models/Post.js";

export const getAllPosts = async () => {
    return await Post.find().sort({ createdAt: -1 });
};

export const getPostById = async (id) => {
    return await Post.findById(id);
};

export const createPost = async (data) => {
    return await Post.create(data);
};

export const updatePost = async (id, data) => {
    return await Post.findByIdAndUpdate(id, data, { new: true });
};

export const deletePost = async (id) => {
    return await Post.findByIdAndDelete(id);
};
