import MovieCard from "@/components/movieCard";
import SearchBar from "@/components/searchBar";
import icons from "@/constants/icons";
import api from "@/services/api";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import {Ionicons} from "@expo/vector-icons";


export default function Home() {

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
    <View className="flex-1 bg-primary-300 pt-10">
      
      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}
      contentContainerStyle={{minHeight: '100%', paddingBottom: 10}}
      >
        {/* App logo/title */}
        <View className="flex-row justify-between items-center mb-5">

          <TouchableOpacity className="bg-primary-100 p-2 rounded-full flex-row items-center gap-2"
          onPress={()=> router.push("/profile")}
          activeOpacity={0.7}
          >
            {/* <Image source={icons.favicon} className="size-12" /> */}
            <Ionicons name="person-circle" size={50} color={"#fff"}/>
            
            <Text className="text-white font-bold">User Name</Text>
          </TouchableOpacity>

          <View className="flex-1 flex-row items-center ml-10">
            <Image source={icons.favicon}/>
            <Text className="text-white font-bold text-4xl text-center">Nex <Text className="text-blue-500">Flix</Text></Text>

          </View>

        </View>


        <View 
        className="mt-5 mb-5"
        >
          <SearchBar 
          onPress={() => router.push("/search")}
          placeholder="Search for a movie"
          />
        </View>


        <FlatList
        data={movieData}
          //@ts-ignore
        keyExtractor={(item) => item.id}
        renderItem={({item}) => (
          //@ts-ignore
          <MovieCard {...item} />
        )}
        scrollEnabled={false}
        ListHeaderComponent={
          <Text className="text-white font-bold mb-5">Popular Movies</Text>
        }
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: 'flex-start',
          gap: 20,
          paddingRight: 5,
          marginBottom: 10
        }}
        className="mt-2 pb-32 flex-1"
        />


      </ScrollView>
    </View>
  );
}
