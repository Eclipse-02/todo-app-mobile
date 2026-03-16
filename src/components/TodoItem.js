import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

const TodoItem = memo(({ todo, onToggle, onDelete, onLongPress, isActive }) => {
    const { theme } = useTheme();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = todo.dueDate ? new Date(todo.dueDate) : null;
    if (due) due.setHours(0, 0, 0, 0);

    const isOverdue = due && due < today;
    const isToday = due && due.getTime() === today.getTime();

    return (
        <TouchableOpacity style={[styles.container, { backgroundColor: theme.card }, isActive && { backgroundColor: "#38BDF8" }]} onLongPress={onLongPress}>
            <View style={styles.flexRow}>
                {/* Checkbox */}
                <TouchableOpacity
                    style={[styles.checkbox, todo.done && styles.checkboxDone, isActive && { borderColor: "#FFFFFF" }]}
                    onPress={() => onToggle(todo.id)}
                >
                    {todo.done && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>
                {/* Teks */}
                <View style={styles.flexColumn}>
                    <Text style={[styles.text, todo.done && styles.textDone, { color: theme.text }]}>
                        {todo.text}
                    </Text>
                    <Text style={[styles.text, todo.done && styles.textDone, { color: isOverdue ? "red" : isToday ? "orange" : theme.text }]}>
                        {todo.dueDate
                            ? new Date(todo.dueDate).toLocaleDateString()
                            : "No deadline"}
                    </Text>
                </View>
            </View>
            {/* Hapus */}
            <TouchableOpacity
                style={styles.deleteBtn}
                onPress={() => onDelete(todo.id)}
            >
                <Text style={styles.deleteText}>✕</Text>
            </TouchableOpacity>
        </TouchableOpacity>
    );
});

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        marginBottom: 8,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
    },
    flexColumn: {
        flexDirection: 'column',
    },
    flexRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#38BDF8',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    checkboxDone: {
        backgroundColor: '#38BDF8',
        borderColor: '#38BDF8',
    },
    checkmark: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
    text: { flex: 1, fontSize: 16, color: '#1E293B' },
    textDone: { textDecorationLine: 'line-through', color: '#94A3B8' },
    deleteBtn: { padding: 6 },
    deleteText: { color: '#F97316', fontSize: 16, fontWeight: 'bold' },
});

export default TodoItem;