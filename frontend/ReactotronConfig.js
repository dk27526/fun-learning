import Reactotron from "reactotron-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Only configure Reactotron in development mode
if (__DEV__) {
  const reactotron = Reactotron.configure({
    name: "Kids App",
    // Uncomment and set your host if connecting to a physical device
    // host: "192.168.1.xxx", // your computer's IP address
  })
    .useReactNative({
      // Optional: configure plugins
      asyncStorage: {
        ignore: ["persist:root"], // ignore specific AsyncStorage keys
      },
      networking: {
        // optionally, you can turn it off
        ignoreUrls: /symbolicate/,
      },
      editor: false, // set to true if you want to see file names in stack traces
      errors: { veto: (stackFrame) => false }, // or turn it off with false
      overlay: false, // set to true if you want to see the overlay
    })
    .setAsyncStorageHandler(AsyncStorage) // AsyncStorage would either come from `react-native` or `@react-native-async-storage/async-storage` depending on where you get it from
    .connect(); // let's connect!

  // Clear Reactotron on each app load
  reactotron.clear();

  // Make Reactotron available globally for console.tron usage
  console.tron = reactotron;
}

export default Reactotron;