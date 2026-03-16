import uuid from 'react-native-uuid';

export const ACTIONS = {
    ADD_TODO: 'ADD_TODO',
    TOGGLE_TODO: 'TOGGLE_TODO',
    DELETE_TODO: 'DELETE_TODO',
    EDIT_TODO: 'EDIT_TODO',
    CLEAR_DONE: 'CLEAR_DONE',
    SET_TODOS: 'SET_TODOS',
};

export const todoReducer = (state, action) => {
    switch (action.type) {
        case ACTIONS.ADD_TODO:
            if (!action.payload.text.trim()) return state;
            return [
                ...state,
                {
                    id: uuid.v4(),
                    text: action.payload.text.trim(),
                    done: false,
                    dueDate: action.payload.dueDate ?? null,
                    createdAt: new Date().toISOString(),
                }
            ];
        case ACTIONS.TOGGLE_TODO:
            return state.map(todo =>
                todo.id === action.id
                    ? { ...todo, done: !todo.done }
                    : todo
            );
        case ACTIONS.DELETE_TODO:
            return state.filter(todo => todo.id !== action.id);
        case ACTIONS.EDIT_TODO:
            return state.map(todo =>
                todo.id === action.id
                    ? { ...todo, text: action.payload }
                    : todo
            );
        case ACTIONS.CLEAR_DONE:
            return state.filter(todo => !todo.done);
        case ACTIONS.SET_TODOS:
            return action.payload;
        default:
            return state;
    }
};