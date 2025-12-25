function combineReducers(reducers: any) {
    return function combineReducer(state: any = {}, action: any) {
        let nextState: any = {};
        for (let key in reducers) {
            let previousStateForKey = state[key];
            let reducerForKey = reducers[key];
            nextState[key] = reducerForKey(previousStateForKey, action);
        }
        return nextState;
    }
}
export default combineReducers;
