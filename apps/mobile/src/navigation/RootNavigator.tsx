import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import DiscoveryScreen from "@/screens/discovery/DiscoveryScreen";
import ChefProfileScreen from "@/screens/chef-profile/ChefProfileScreen";
import CheckoutScreen from "@/screens/checkout/CheckoutScreen";
import OrderTrackingScreen from "@/screens/order-tracking/OrderTrackingScreen";
import SubscriptionSetupScreen from "@/screens/subscription/SubscriptionSetupScreen";
import ChefDashboardScreen from "@/screens/chef-dashboard/ChefDashboardScreen";

const ConsumerStack = createNativeStackNavigator();
const ChefStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Consumer-facing flow: discovery -> chef profile -> checkout -> order tracking -> subscription
function ConsumerStackNavigator() {
  return (
    <ConsumerStack.Navigator>
      <ConsumerStack.Screen name="Discovery" component={DiscoveryScreen} />
      <ConsumerStack.Screen name="ChefProfile" component={ChefProfileScreen} />
      <ConsumerStack.Screen name="Checkout" component={CheckoutScreen} />
      <ConsumerStack.Screen name="OrderTracking" component={OrderTrackingScreen} />
      <ConsumerStack.Screen name="SubscriptionSetup" component={SubscriptionSetupScreen} />
    </ConsumerStack.Navigator>
  );
}

// Chef-facing flow: dashboard, menu manager, order detail
function ChefStackNavigator() {
  return (
    <ChefStack.Navigator>
      <ChefStack.Screen name="ChefDashboard" component={ChefDashboardScreen} />
    </ChefStack.Navigator>
  );
}

// Bottom tabs switch between Consumer mode and Chef mode — a homemaker who both
// cooks and orders can use either without separate app installs.
export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Order Food" component={ConsumerStackNavigator} />
        <Tab.Screen name="Cook & Sell" component={ChefStackNavigator} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
