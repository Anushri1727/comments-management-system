import { useComments } from "../hooks/useComments"

const CommentListPage = () => {
    const {
        data: comments,
        isLoading, isError, error
    }= useComments()

    if(isLoading){
        return <h2>Loading comments ...</h2>
    }

    if(isError){
        return <h2>{error.message}</h2>
    }

  return (
    <div>
        <h1>Comment List </h1>
        {comments?.map((comment)=> (
            <p key={comment.id}>{comment.name}</p>
        ))}
    </div>
  )
}

export default CommentListPage