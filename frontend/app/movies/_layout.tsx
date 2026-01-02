
import { Stack } from "expo-router";

function MovieDetailLayout() {

    return (
        <Stack>
            <Stack.Screen name="[id]" options={{headerShown: false}} />
        </Stack>
    );
}

export default MovieDetailLayout;