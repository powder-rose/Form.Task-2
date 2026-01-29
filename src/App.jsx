import { useState } from "react";
import CommentsSection from "./CommentsSection";

export default function App() {
    const [comments, setComments] = useState([
        { id: 1, text: "Первый комментарий" },
        { id: 2, text: "Второй комментарий" },
    ]);

    return (
        <CommentsSection
            initialComments={comments}
            onCommentSaved={(comment) =>
                setComments((prev) => [...prev, comment])
            }
        />
    );
}
