import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CourseListScreen from './CourseListScreen';
import CourseDetailScreen from './CourseDetailScreen';
import WishlistScreen from './WishlistScreen';

type AllCoursesStackParamList = {
  CourseList: undefined;
  CourseDetail: { courseId: string; title: string; description: string };
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator<AllCoursesStackParamList>();

function AllCoursesStack() {
  return (
    <Stack.Navigator
      screenOptions={({ navigation }) => ({
        headerLeft: () => (
          <Text onPress={() => (navigation as any).toggleDrawer()} style={{ marginLeft: 12 }}>
            ☰
          </Text>
        ),
      })}
    >
      <Stack.Screen name="CourseList" component={CourseListScreen} options={{ title: 'Courses' }} />
      <Stack.Screen name="CourseDetail" component={CourseDetailScreen} options={{ title: 'Course Detail' }} />
    </Stack.Navigator>
  );
}

export default function CoursesTabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="AllCourses" component={AllCoursesStack} options={{ title: 'All Courses' }} />
      <Tab.Screen name="Wishlist" component={WishlistScreen} options={{ title: 'My Wishlist' }} />
    </Tab.Navigator>
  );
}
