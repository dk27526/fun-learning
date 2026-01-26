const getItem = async (key: string) => {
    return localStorage.getItem(key)
}

const setItem = async (key: string, value: string) => {
    return localStorage.setItem(key, value)
}

const LocalStorage = {
    getItem,
    setItem,
}

export default LocalStorage;
