import { colors } from '../constants/colors';
import { MaterialIcons } from '@react-native-vector-icons/material-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Transactions from '../screens/transactions';
import AddTransactions from '../screens/add-transactions';
import Summary from '../screens/summary';
import { NavigationContainer } from '@react-navigation/native';

const Tab = createBottomTabNavigator();

export default function Tabs() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarHideOnKeyboard: true,
          headerTintColor: colors.primaryContrast,
          headerTitleAlign: 'center',
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.inactive,
          tabBarButton: props => (
            <TouchableOpacity {...(props as any)} activeOpacity={0.8} />
          ),
          headerStyle: {
            backgroundColor: colors.primary,
          },
          tabBarStyle: {
            height: 60,
            paddingTop: 5,
            backgroundColor: colors.background,
          },
        }}
      >
        <Tab.Screen
          name="index"
          component={Transactions}
          options={{
            title: 'Transações',
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="attach-money" color={color} size={28} />
            ),
          }}
        />
        <Tab.Screen
          name="add-transactions"
          component={AddTransactions}
          options={{
            title: 'Adicionar Transações',
            tabBarLabel: '',
            tabBarIcon: () => (
              <View style={styles.addButton}>
                <MaterialIcons
                  name="add"
                  color={colors.primaryContrast}
                  size={40}
                />
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="summary"
          component={Summary}
          options={{
            title: 'Resumo',
            tabBarIcon: ({ color }) => (
              <MaterialIcons name="pie-chart" color={color} size={28} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  addButton: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: 64,
    width: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
  },
});
