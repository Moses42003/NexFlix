import React from 'react';
import { TextInput, TouchableOpacity } from 'react-native';


interface Props {
    placeholder: string;
    onPress?: () => void;
    value?: string;
    onChange?: (value: string) => void;
    onSubmit?: (value: any) => void;
}

function SearchBar({onPress, placeholder, value, onChange, onSubmit}: Props) {
    return (
        <TouchableOpacity className='flex-row items-center rounded-full bg-dark-200 px-5 py-4'>
            <TextInput 
            onPress={onPress}
            placeholder={placeholder}
            onChangeText={onChange}
            value={value}
            placeholderTextColor="#a8b5db"
            className='flex-1 ml-2 text-white'
            onSubmitEditing={onSubmit}
            />
        </TouchableOpacity>
    );
}

export default SearchBar;