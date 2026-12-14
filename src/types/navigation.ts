import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigatorScreenParams } from '@react-navigation/native';


type MainTabParamList = {
  Home: undefined;
  Favorites: undefined;
  Profile: { userId: string };
  Settings: { theme: 'light' | 'dark' };
};

type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  Details: { groupId: string };
};


const RootStack = createNativeStackNavigator<RootStackParamList>();
const MainTab = createBottomTabNavigator<MainTabParamList>();

export { RootStack, RootStackParamList, MainTab, MainTabParamList };