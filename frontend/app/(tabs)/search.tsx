import MovieCard from "@/components/movieCard";
import SearchBar from "@/components/searchBar";
import icons from "@/constants/icons";
import api from "@/services/api";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Image, ScrollView, StatusBar, Text, View } from "react-native";


export default function Search() {

    const [searchMovies, setSearchMovies] = useState([]);
    const [query, setQuery] = useState('');
    const [nothing, setNothing] = useState('')

    async function FetchSearch() {
        const response = await api.get(`/search/movie/${query}`)

        // setQuery('')

        // console.log(response.data);
        setSearchMovies(response.data);
    }

    function onSubmit() {
        FetchSearch();
        {query && !searchMovies ? setNothing('No movie found') : ''}
    }

    return (
        <View
        className="bg-primary-300 flex-1 pt-10"
        >

            <ScrollView
            className="flex-1 px-5"
            >
                <FlatList
                data={searchMovies}
                //@ts-ignore
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                renderItem={({item}) => (
                    <MovieCard
                    // @ts-ignore
                    {...item}
                    />
                )}

                ListHeaderComponent={
                    <View 
                    className="mt-5 mb-5"
                    >
                        <SearchBar 
                        placeholder="Search for a movie.."
                        value={query}
                        onChange={(text) => {
                            setQuery(text);
                            // FetchSearch();
                        }}
                        onSubmit={onSubmit}
                        />
                        
                        {searchMovies ? (
                            <Text className="text-white">None</Text>
                        ) : ''}
                    </View>
                }
                ListEmptyComponent={
                    <Text className="text-light-200 mt-2 p-2 text-s text-center">
                        {!query ? "Type a movie to search" : ''}
                    </Text>
                }
                />
            </ScrollView>

        </View>
    )
}