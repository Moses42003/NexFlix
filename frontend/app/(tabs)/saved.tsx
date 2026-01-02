import HorCard from "@/components/horMovieCard";
import SearchBar from "@/components/searchBar";
import api from "@/services/api";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, ScrollView, Text, View } from "react-native";

export default function Saved() {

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
        <View className="bg-primary-300 flex-1 pt-10">
            <ScrollView
            showsVerticalScrollIndicator={false}
            className="px-5"
            contentContainerStyle={{
                minHeight: "100%",
                paddingBottom: 10
            }}
            >
                <View 
                className="mt-5 mb-5"
                >
                <SearchBar 
                placeholder="Search through saved videos"
                />
                </View>

                <FlatList 
                scrollEnabled={false}
                data={movieData}
                //@ts-ignore
                keyExtractor={(item)=>item.id}
                renderItem={({item}) => (
                    //@ts-ignore
                    <HorCard {...item} />
                )}
                className="pb-32 flex-1"
                />

            </ScrollView>
        </View>
    )
}