import {Text, View, StyleSheet } from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';

export type TabMenuParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
};

function HomeScreen(){
    return(
        <View style={styles.container}>
            <Text style={styles.subtitle}>Welcome to the App!</Text>
        </View>
    )
};

function ProfileScreen(){
    return(
        <View style={styles.container}>
            <Text style={styles.subtitle}>Name: "John Doe", Username: "@johndoe" </Text>
        </View>
    )
};

function SettingsScreen(){
    return(
        <View style={styles.container}>
            <Text style={styles.subtitle}>Settings Screen</Text>
        </View>
    )
}


export default function TabBottonNavigator() {
  const Tab = createBottomTabNavigator<TabMenuParamList>();
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};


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