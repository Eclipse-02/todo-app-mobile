export const buildTodoList = (todos, filter) => {
    if (filter === "completed") {
        return todos.map(todo => ({
            type: "todo",
            ...todo
        }));
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const overdue = [];
    const todayTodos = [];
    const upcoming = [];

    todos.forEach(todo => {
        if (todo.done) return;

        if (!todo.dueDate) {
            upcoming.push(todo);
            return;
        }

        const due = new Date(todo.dueDate);

        if (due < today) overdue.push(todo);
        else if (due >= today && due < tomorrow) todayTodos.push(todo);
        else upcoming.push(todo);
    });

    const result = [];

    const pushSection = (title, items) => {
        if (items.length === 0) return;

        result.push({
            type: "header",
            id: `header-${title}`,
            title
        });

        items.forEach(todo => {
            result.push({
                type: "todo",
                ...todo
            });
        });
    };

    pushSection("Overdue", overdue);
    pushSection("Today", todayTodos);
    pushSection("Upcoming", upcoming);

    return result;
};