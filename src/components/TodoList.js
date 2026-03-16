import React from 'react'
import { Text, FlatList, StyleSheet } from 'react-native'
import { useTodos } from '../hooks/useTodos';
import { useFilter } from '../hooks/useFilter';
import TodoItem from '../components/TodoItem';

const TodoList = () => {
    const { activeFilter } = useFilter();
    const {
            todos,
            toggleTodo,
            deleteTodo,
        } = useTodos(activeFilter);

    return (
        <FlatList
            data={todos}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
                <TodoItem
                    todo={item}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                />
            )}
            ListEmptyComponent={(
                <Text style={styles.emptyText}>
                    Tidak ada todo{' '}
                    {activeFilter !== 'all' ? `dengan filter '${activeFilter}'` : ''}
                </Text>
            )}
            showsVerticalScrollIndicator={false}
        />
    )
}

const styles = StyleSheet.create({
    emptyText: {
        textAlign: 'center',
        color: '#94A3B8',
        marginTop: 60,
        fontSize: 16,
    },
});

export default TodoList