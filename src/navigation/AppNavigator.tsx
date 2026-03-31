import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { useAppStore } from '../store/appStore';

// Screens
import { ChildHome } from '../screens/child/ChildHome';
import { ParentOnboarding } from '../screens/parent/ParentOnboarding';
import { ParentGate } from '../screens/parent/ParentGate';
import { ParentDashboard } from '../screens/parent/ParentDashboard';
import { HearAndTap } from '../screens/activities/HearAndTap';
import { BuildSyllable } from '../screens/activities/BuildSyllable';
import { BuildWord } from '../screens/activities/BuildWord';
import { ChooseWord } from '../screens/activities/ChooseWord';
import { RewardScreen } from '../screens/child/RewardScreen';

export type RootStackParamList = {
  ParentOnboarding: undefined;
  ChildHome: undefined;
  ParentGate: undefined;
  ParentDashboard: undefined;
  HearAndTap: undefined;
  BuildSyllable: undefined;
  BuildWord: undefined;
  ChooseWord: undefined;
  RewardScreen: undefined;
  // Future screens: WorldMap, ActivityScreens, etc.
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  const { hasCompletedOnboarding } = useAppStore();

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!hasCompletedOnboarding ? (
          <Stack.Screen name="ParentOnboarding" component={ParentOnboarding} />
        ) : (
          <>
            <Stack.Screen name="ChildHome" component={ChildHome} />
            <Stack.Screen
              name="ParentGate"
              component={ParentGate}
              options={{ presentation: 'transparentModal' }} // so it overlays
            />
            <Stack.Screen name="ParentDashboard" component={ParentDashboard} />
            <Stack.Screen name="HearAndTap" component={HearAndTap} />
            <Stack.Screen name="BuildSyllable" component={BuildSyllable} />
            <Stack.Screen name="BuildWord" component={BuildWord} />
            <Stack.Screen name="ChooseWord" component={ChooseWord} />
            <Stack.Screen name="RewardScreen" component={RewardScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
