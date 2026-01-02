import icons from '@/constants/icons';
import api from '@/services/api';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

interface Props {
    id: string,
    title: string,
    ratings: number,
    release_date: string
}

function MovieCard({id, title, ratings, release_date}: Props) {

    return (
        <Link href={`/movies/${id}`} asChild>
            <TouchableOpacity
            activeOpacity={0.7}
            className='w-[30%]'
            >
                <Image 
                source={icons.favicon}
                className='w-full h-52 rounded-lg'
                />
                <Text className='font-bold text-white' numberOfLines={1}>{title}</Text>

                {/* <View
                className='flex-row items-center justify-start mt-1 mb-1'
                >
                    <Ionicons name='star' color={"yellow"} size={15} />

                    <Text className='text-white ml-2'>{Math.round(ratings / 2)}</Text>
                </View> */}


                <View className='flex-row items-center justify-between'>
                    <Text className='text-light-200 text-xs font-medium'>
                        {release_date.split('-')[0]}
                    </Text>

                    {/* <Text className='text-xs font-medium text-light-200 uppercase mr-1'>
                        Movie
                    </Text> */}
                </View>
            </TouchableOpacity>
        </Link>
    );
}

export default MovieCard;