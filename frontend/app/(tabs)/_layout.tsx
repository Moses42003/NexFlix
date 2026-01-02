import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';
import { StatusBar } from 'react-native';

function TabLayout() {
    return (
        <Tabs
        screenOptions={{
            // tabBarShowLabel: false
            tabBarItemStyle: {
                width: '100%',
                height: '100%',
                justifyContent: 'center',
                alignItems: 'center'
            },

            tabBarStyle: {
                backgroundColor: "#0f0d23",
                borderRadius: 50,
                marginHorizontal: 20,
                marginBottom: 36,
                height: 52,
                position: 'absolute',
                overflow: 'hidden',
                borderWidth: 1,
                borderColor: '#0f0d23'
            }

        }}
        >
            <Tabs.Screen 
            name='index' 
            options={{
                title: "Home",
                headerShown: false,
                tabBarIcon: (({size, color, focused}) => 
                    focused ?
                    <Ionicons name='home' size={size} color={color} />
                    : <Ionicons name='home-outline' size={size} color={color} />
                )
            }}
            />

            <Tabs.Screen 
            name='search' 
            options={{
                title: "Search",
                headerShown: false,
                tabBarIcon: (({size, color, focused}) => 
                    focused ?
                    <Ionicons name='search' size={size} color={color} />
                    : <Ionicons name='search-outline' size={size} color={color} />
                )
            }}
            />

            <Tabs.Screen 
            name='add' 
            options={{
                title: "Add",
                headerShown: false,
                tabBarIcon: (({size, color, focused}) => 
                    focused ?
                    <Ionicons name='add-circle' size={size} color={color} />
                    : <Ionicons name='add-circle-outline' size={size} color={color} />
                )
            }}
            />

            <Tabs.Screen 
            name='saved' 
            options={{
                title: "Saved",
                headerShown: false,
                tabBarIcon: (({size, color, focused}) => 
                    focused ?
                    <Ionicons name='save' size={size} color={color} />
                    : <Ionicons name='save-outline' size={size} color={color} />
                )
            }}
            />

            <Tabs.Screen 
            name='profile' 
            options={{
                title: "Profile",
                headerShown: false,
                tabBarIcon: (({size, color, focused}) => 
                    focused ?
                    <Ionicons name='person-circle' size={size} color={color} />
                    : <Ionicons name='person-circle-outline' size={size} color={color} />
                )
            }}
            />
            <StatusBar hidden />
            
        </Tabs>
    );
}

export default TabLayout;