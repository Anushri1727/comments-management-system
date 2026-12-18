import { useQuery } from "@tanstack/react-query"
import { getComments } from "../api/comments.api"

export const useComments = () => {
    return useQuery({
        queryKey : ["comments"],
        queryFn : getComments
    })
}