function logger({ getState, dispatch }: any) {
    return function (next: any) {
        return function (action: any) {
            console.log('dispatching', action);
            let result = next(action);
            console.log('next state', getState());
            return result;
        }
    }
}
export default logger;