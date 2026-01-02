import { Ionicons } from "@expo/vector-icons";
import { TextInput, TouchableOpacity } from "react-native";

interface Props {
    placeholder: string,
    icon: string,
    iconSize: number,
    iconColor: string,
    height?: number,
}

export default function Input({placeholder, icon, iconSize, iconColor, height}: Props) {
    return (
        <TouchableOpacity
        className="w-full p-2 rounded-xl bg-primary-100 flex-row items-center gap-2 h-16 my-3"
        style={{height: height}}
        >
            <Ionicons name={icon} size={iconSize} color={iconColor}/>
            <TextInput placeholder={placeholder} className="text-light-200 flex-1 font-bold text-lg" placeholderTextColor={"grey"}/>
        </TouchableOpacity>
    )
}