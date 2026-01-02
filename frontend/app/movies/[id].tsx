import icons from '@/constants/icons';
import api from '@/services/api';
import { Ionicons } from '@expo/vector-icons';
import { Link, router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';

function MovieDetails() {
    const {id} = useLocalSearchParams()

    const [movie, setMovie] = useState({})

    async function fetchDetails() {
        const response = await api.get(`/movie/${id}`);

        // console.log(response.data);
        setMovie(response.data);
    }

    useEffect(()=> {
        fetchDetails();
    }, []);


    return (
        <View className='bg-primary-300 flex-1 pb-32'>
            <ScrollView 
            className='flex-1'
            showsVerticalScrollIndicator={false}
            >
                <Image 
                source={icons.favicon}
                className='w-full h-[400px]'
                resizeMode='stretch'
                />
                <View
                className='px-3 mt-2'
                >

                    <Text className='text-white font-bold text-2xl mt-1 mb-1'>{movie.title}</Text>

                    <View
                    className='w-full flex-row justify-between pl-2 pr-2'
                    >
                        <View 
                        className='flex-row items-center gap-1 bg-primary-100 p-1 rounded-full'
                        >
                            <Ionicons name='star' color={"yellow"} size={15} />

                            <Text 
                            className='text-light-100 text-xs'
                            //@ts-ignore

                            >
                                {movie.ratings}/10
                            </Text>
                        </View>
                        <Text 
                        className='text-light-100'
                        //@ts-ignore
                        >{movie.release_date}</Text>
                    </View>


                    <View 
                    className='p-2 mt-1 mb-1'
                    >
                        <Text className='text-light-100 font-semibold'>Overview</Text>

                        <Text 
                        className='text-light-200 font-normal p-1'
                        //@ts-ignore
                        >{movie.overview}</Text>
                    </View>

                    <View 
                    className='p-2'
                    >
                        <Text className='text-light-100 font-semibold'>Genres</Text>

                        <Text className='text-light-200 font-semibold'>{movie.genre}</Text>
                    </View>
                </View>

            </ScrollView>

            <View className='absolute bottom-0 w-full px-4 mb-6'>
                <TouchableOpacity 
                activeOpacity={0.7}
                onPress={() => router.back()}
                className='bg-accent w-full h-20 p-2 mb-5 z-1 rounded-full items-center justify-center'
                >
                    <Text
                    className='text-2xl'
                    >Back</Text>
                </TouchableOpacity>

            </View>


            <StatusBar hidden />
        </View>
    );
}

export default MovieDetails;