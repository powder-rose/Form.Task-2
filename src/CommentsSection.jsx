import { useState, useOptimistic, useActionState } from "react";
import { addCommentAction } from "./addCommentAction";
import styles from "./CommentsSection.module.css";

export default function CommentsSection({
                                            initialComments,
                                            onCommentSaved,
                                        }) {
    const [text, setText] = useState("");
    const [error, setError] = useState(null);

    const [optimisticComments, addOptimistic] = useOptimistic(
        initialComments,
        (state, newComment) => [...state, newComment]
    );

    const [, sendComment, isPending] = useActionState(
        async (_, comment) => {
            const saved = await addCommentAction(null, comment);
            onCommentSaved(saved);
        },
        null
    );

    async function handleSubmit(e) {
        e.preventDefault();
        setError(null);

        if (!text.trim()) return;

        const tempComment = {
            id: crypto.randomUUID(),
            text,
            optimistic: true,
        };

        addOptimistic(tempComment);
        setText("");

        try {
            await sendComment(tempComment);
        } catch (err) {
            setError(err.message);
        }
    }

    return (
        <div className={styles["comments-section"]} >
            <h3 className={styles.header}>Комментарии</h3>

            <ul>
                {optimisticComments.map((c) => (
                    <li key={c.id}>
                        {c.text}
                        {c.optimistic && " ⏳"}
                    </li>
                ))}
            </ul>

            <form className={styles.form} onSubmit={handleSubmit}>
        <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className={styles.textarea}
        />

                <button className={styles["send-button"]} disabled={isPending}>
                    {isPending ? "Отправка..." : "Отправить"}
                </button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
    );
}