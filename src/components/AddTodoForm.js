import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';
import DateTimePicker from '@react-native-community/datetimepicker';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const AddTodoForm = ({ onAdd }) => {
    const { theme, isDarkMode } = useTheme();
    const [text, setText] = useState([]);
    const [dueDate, setDueDate] = useState(null);
    const [showPicker, setShowPicker] = useState(false);

    const handleSubmit = () => {
        if (text.trim()) {
            onAdd(text, dueDate);
            setText('');
            setDueDate(null);
        }
    };

    const onChangeDate = (event, selectedDate) => {
        setShowPicker(false);

        if (selectedDate) {
            setDueDate(selectedDate);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.flexColumn}>
                <TextInput
                    style={[styles.input, { color: theme.text, backgroundColor: theme.background, borderColor: theme.border }]}
                    value={text}
                    onChangeText={setText}
                    placeholder='Tambahkan todo baru...'
                    placeholderTextColor={isDarkMode ? '#FFFFFF' : '#94A3B8'}
                    onSubmitEditing={handleSubmit}
                    returnKeyType='done'
                />
                <Text style={[styles.dateText, { color: theme.text }]}>
                    Due Date: {""}
                    {dueDate
                        ? dueDate.toLocaleDateString()
                        : "-"
                    }
                </Text>
            </View>
            <View style={styles.flexRow}>
                <TouchableOpacity style={styles.button} onPress={() => setShowPicker(true)}>
                    <MaterialIcons name="date-range" size={24} color="white" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                    <Text style={styles.buttonText}>+</Text>
                </TouchableOpacity>
            </View>
            {showPicker && (
                <DateTimePicker
                    value={dueDate || new Date()}
                    mode="date"
                    display="default"
                    minimumDate={new Date()}
                    onChange={onChangeDate}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 36,
        gap: 8,
    },
    flexColumn: {
        flexDirection: 'column',
        gap: 8,
    },
    flexRow: {
        flexDirection: 'row',
        gap: 8,
    },
    input: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 14,
        fontSize: 16,
        color: '#1E293B',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        width: 224,
        minHeight: 52
    },
    button: {
        width: 52,
        height: 52,
        backgroundColor: '#38BDF8',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: { color: '#FFFFFF', fontSize: 26, fontWeight: 'bold' },
    dateText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
});

export default AddTodoForm;