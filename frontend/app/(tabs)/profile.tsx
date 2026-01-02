import MovieCard from "@/components/movieCard";
import SettingOne from "@/components/setting";
import api from "@/services/api";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { FlatList, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export default function Profile() {

    const [movieData, setMovieData] = useState([]);

    async function fetchovies() {
        const response = await api.get('/movies/all');

        // console.log(response.data);
        setMovieData(response.data);
    }


    useEffect(() => {
        fetchovies();
    }, [])

    return (
        <View
        className="bg-primary-300 flex-1 pt-10"
        >
            <TouchableOpacity activeOpacity={0.7} className="w-full items-end mb-3 py-1">
                <Ionicons name="settings" size={25} color={"white"} />
            </TouchableOpacity>
            <ScrollView
            className="flex-1 px-2"
            >
                <View
                className="items-center mb-5"
                >
                    <Ionicons name="person-circle" size={80} color={"white"}/>
                    <Text className="text-light-100 text-xl">User Name</Text>
                    <Text className="text-light-200">email@email.email</Text>

                    <View className="mt-2 flex-row gap-2">
                        <View className="items-center border-r-2 border-light-200 pr-2">
                            <Text className="text-light-300 text-xs">My videos</Text>
                            <Text className="text-light-100">10</Text>
                        </View>

                        <View className="items-center">
                            <Text className="text-light-300 text-xs">Saved</Text>
                            <Text className="text-light-100">10</Text>
                        </View>
                    </View>
                </View>

                <View className="my-10">
                    <FlatList
                    data={movieData}
                    //@ts-ignore
                    keyExtractor={(item) => item.id}
                    renderItem={({item}) => (
                    //@ts-ignore
                    <MovieCard {...item} />
                    )}
                    scrollEnabled={false}
                    numColumns={3}
                    columnWrapperStyle={{
                    justifyContent: 'flex-start',
                    gap: 20,
                    paddingRight: 5,
                    marginBottom: 10
                    }}
                    className="mt-2 pb-32 flex-1"
                    />
                </View>
            </ScrollView>
        </View>
    )
}