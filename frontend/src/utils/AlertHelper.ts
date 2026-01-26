import { Alert, Platform } from "react-native";

class AlertHelper {
	showError = (error: any) => {
		let message;
		if (typeof error === 'string') {
			message = error;
		} else {
			message = error?.message || JSON.stringify(error);
		}
		Platform.OS === 'web' ? alert(message) : Alert.alert("Error", message);
	}
}

export default new AlertHelper;
