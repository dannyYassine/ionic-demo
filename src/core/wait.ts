export const wait = (time = 1000) => {
    return new Promise((resolve: (value: undefined) => void) => {
        setTimeout(() => {
            resolve(undefined);
        }, time)
    });
}