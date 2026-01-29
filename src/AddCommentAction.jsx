export async function addCommentAction(_, comment) {
    await new Promise((r) => setTimeout(r, 1000));

    if (Math.random() < 0.1) {
        throw new Error("Ошибка сервера");
    }

    return {
        id: Date.now(),
        text: comment.text,
    };
}