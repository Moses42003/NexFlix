import ButtonComp from "@/components/ButtonComp";
import Input from "@/components/input";
import icons from "@/constants/icons";
import { Ionicons } from "@expo/vector-icons";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function AddVid() {
    return (
        <View
        className="flex-1 bg-primary-300 pt-10"
        >
            <ScrollView
            showsVerticalScrollIndicator={false}
            className="flex-1 p-5"
            >
                {/* <Ionicons name="p" color={"white"} size={30} /> */}
                <View className="items-center mb-5">
                    <Image source={icons.favicon} />
                </View>
                <Text className="text-2xl font-extrabold uppercase text-light-100 text-center my-2">Add Video</Text>
                <Text className="text-light-200 text-center mb-2">Add a video content for others to see</Text>
                <Input icon="pencil" iconSize={20} placeholder="Enter Video Title" iconColor="white" />


                <Input icon="cloud-upload" iconSize={20} iconColor="tomato" placeholder="Upload Video Thumbnail"/>

                <Input height={120} icon="cloud-upload" iconSize={20} iconColor="tomato" placeholder="Upload Video"/>

                <Input icon="pencil"  iconSize={20} placeholder="Enter Video Description" iconColor="white" />

                <ButtonComp text="Add" />
            </ScrollView>
        </View>
    )
}