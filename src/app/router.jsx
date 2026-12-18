import { createBrowserRouter, Navigate } from "react-router-dom";
import CommentListPage from "../features/comments/pages/CommentListPage";
import CommentDetailsPage from "../features/comments/pages/CommentDetailsPage";
import CommentFormPage from "../features/comments/pages/CommentFormPage";

const router = createBrowserRouter([
    {
        path:"/",
        element: <Navigate to="/comments" replace/>
    },
    {
        path:"/comments",
        element: <CommentListPage/>
    },
    {
        path:"/comments/new",
        element: <CommentFormPage/>
    },
    {
        path:"/comments/:id",
        element: <CommentDetailsPage/>
    },
    {
        path:"/comments/:id/edit",
        element: <CommentFormPage/>
    }
])

export default router;