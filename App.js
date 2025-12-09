import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { GluestackUIProvider } from "@gluestack-ui/themed";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { config } from "@gluestack-ui/config";
import Router from "./src/router/index";
import { NotesProvider } from "./src/context/NotesContext";

function App() {
  return (
    <SafeAreaProvider>
      <NotesProvider>
        <GluestackUIProvider config={config}>
          <NavigationContainer>
            <Router />
          </NavigationContainer>
        </GluestackUIProvider>
      </NotesProvider>
    </SafeAreaProvider>
  );
}

export default App;
