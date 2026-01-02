import { Text, TouchableOpacity } from "react-native";

interface Props {
    text: string,
    onPress?: () => void,
}

export default function ButtonComp({text, onPress}: Props) {
    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.7} className="bg-accent items-center py-3 rounded-xl my-3">
            <Text className="text-light-100 font-bold text-xl">{text}</Text>
        </TouchableOpacity>
    )
}