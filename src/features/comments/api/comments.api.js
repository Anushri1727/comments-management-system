import api from "../../../lib/axios"

export const getComments = async ()=>{
    const response = await api.get("/comments")
    return response.data
}

export const getCommentById = async (id)=> {
    const response = await api.get(`/comments/${id}`)
    return response.data
}

export const createComment = async(commentData)=> {
    const response = await api.post("/comments", commentData)
    return response.data
}

export const updateComment = async (id, commentData)=> {
    const response = await api.put(`/comment/${id}`, commentData)
    return response.data
}

export const deleteComment = async(id)=> {
    const response = await api.delete(`/comments/${id}`)
    return response.data
}