import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

interface Props {
    iconName: string,
    settingName: string,
    color: string
}

export default function SettingOne({iconName, settingName, color}: Props) {
    return (
        <Link href={"/"}
        className="my-3 mt-10">
            <TouchableOpacity
            activeOpacity={0.7}
            className="flex-row justify-between w-full"
            >
                <View
                className="flex-row items-center gap-4"
                >
                    <Ionicons name={iconName} size={20} color={color} />
                    <Text style={{color: color}} className="font-semibold text-s">{settingName}</Text>
                </View>
                {settingName == "Logout" ? '' : (
                    <Ionicons name="caret-forward-sharp" color={color} size={20} />

                )}
            </TouchableOpacity>
        </Link>
    )
}