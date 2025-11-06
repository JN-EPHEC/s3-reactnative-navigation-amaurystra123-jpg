import "react-native-reanimated";
import { StyleSheet } from "react-native";
import { createDrawerNavigator } from '@react-navigation/drawer';
import CoursesTabNavigator from './screens/CoursesTabNavigator';
import ProfileScreen from './screens/ProfileScreen';

export type DrawerParamList = {
  Courses: undefined;
  Profile: undefined;
};

const Drawer = createDrawerNavigator<DrawerParamList>();

export default function RootLayout() {
  return (
    <>
      <Drawer.Navigator initialRouteName="Courses">
        <Drawer.Screen name="Courses" component={CoursesTabNavigator} />
        <Drawer.Screen name="Profile" component={ProfileScreen} />
      </Drawer.Navigator>
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0D47A1',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#1565C0',
  },
});