import AsyncStorage from '@react-native-async-storage/async-storage';

const getItem = async (key: string) => {
    return AsyncStorage.getItem(key)
}

const setItem = async (key: string, value: string) => {
    return AsyncStorage.setItem(key, value)
}

const LocalStorage = {
    getItem,
    setItem,
}

export default LocalStorage