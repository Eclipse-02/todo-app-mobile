import React, { useState, useEffect } from 'react';
import {
    View, Text, SafeAreaView,
    StyleSheet, StatusBar,
    TouchableOpacity
} from 'react-native';
import { useTodos } from '../hooks/useTodos';
import { useFilter } from '../hooks/useFilter';
import { useTheme } from '../hooks/useTheme';
import AddTodoForm from '../components/AddTodoForm';
import FilterBar from '../components/FilterBar';
import TodoItem from '../components/TodoItem';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import DraggableFlatList from "react-native-draggable-flatlist";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { buildTodoList } from '../utils/buildTodoList';

const HomeScreen = () => {
    const { theme, isDarkMode, toggleTheme } = useTheme();
    const { activeFilter, setFilter } = useFilter();
    const {
        todos,
        stats,
        addTodo,
        toggleTodo,
        deleteTodo,
        clearDone,
    } = useTodos(activeFilter);
    const [data, setData] = useState([]);
    const listData = buildTodoList(data, activeFilter);

    useEffect(() => {
        setData(todos);
    }, [todos]);

    const renderItem = ({ item, drag, isActive }) => {
        if (item.type === "header") {
            return (
                <Text style={[styles.header.sectionTitle, { color: theme.text }]}>
                    {item.title}
                </Text>
            );
        }

        return (
            <TodoItem
                todo={item}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onLongPress={drag}
                isActive={isActive}
            />
        );
    };

    return (
        <SafeAreaView style={styles.safe}>
            <StatusBar barStyle='light-content' backgroundColor='#0F172A' />
            <View style={[styles.container, { backgroundColor: theme.background }]}>
                {/* Header */}
                <View style={[styles.header, styles.header.flexRow]}>
                    <View style={styles.header.flexColumn}>
                        <Text style={[styles.header.title, { color: theme.text }]}>My Todos</Text>
                        <Text style={[styles.header.subtitle, { color: theme.text }]}>
                            {stats.completed} dari {stats.total} selesai
                        </Text>
                    </View>
                    <TouchableOpacity style={[styles.header.themeButton, { backgroundColor: theme.card }]} onPress={toggleTheme}>
                        {isDarkMode
                            ? <MaterialIcons name="mode-night" size={24} color="white" />
                            : <MaterialIcons name="light-mode" size={24} color="black" />
                        }
                    </TouchableOpacity>
                </View>
                {/* Form tambah todo */}
                <AddTodoForm onAdd={addTodo} />
                {/* Filter bar */}
                <FilterBar
                    activeFilter={activeFilter}
                    onFilterChange={setFilter}
                    stats={stats}
                />
                {/* Daftar todo */}
                <GestureHandlerRootView style={{ flex: 1 }}>
                    <DraggableFlatList
                        data={listData}
                        keyExtractor={(item) => item.id}
                        renderItem={renderItem}
                        onDragEnd={({ data }) => {
                            const reordered = data.filter(i => i.type === "todo");
                            setData(reordered);
                        }}
                        ListEmptyComponent={
                            <Text style={styles.header.emptyText}>
                                Tidak ada todo{' '}
                                {activeFilter !== 'all' ? `dengan filter '${activeFilter}'` : ''}
                            </Text>
                        }
                    />
                    
                </GestureHandlerRootView>
                {stats.completed > 0 && (
                    <Text style={styles.header.clearBtn} onPress={clearDone}>
                        Hapus {stats.completed} item selesai
                    </Text>
                )}
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#0F172A' },
    container: { flex: 1, padding: 20, backgroundColor: '#F8FAFC' },
    header: {
        marginBottom: 24,
        flexColumn: {
            flexDirection: 'column',
        },
        flexRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
        },
        title: {
            fontSize: 32,
            fontWeight: 'bold',
            color: '#0F172A',
            marginBottom: 4,
        },
        subtitle: { fontSize: 14, color: '#64748B' },
        sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8  },
        emptyText: {
            textAlign: 'center',
            color: '#94A3B8',
            marginTop: 60,
            fontSize: 16,
        },
        clearBtn: {
            textAlign: 'center',
            color: '#F97316',
            padding: 12,
            fontSize: 14,
        },
        themeButton: {
            width: 52,
            height: 52,
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 3,
            elevation: 2,
        },
    }
});

export default HomeScreen;