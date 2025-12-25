function createStore(reducer: any, preloadedState?: any) {
    let state: any = preloadedState;
    let listeners: any[] = [];
    function getState() {
        return state;
    }
    function dispatch(action: any) {
        state = reducer(state, action);
        listeners.forEach((listener: any) => listener());
    }
    function subscribe(listener: any) {
        listeners.push(listener);
        return function unsubscribe() {
            listeners = listeners.filter((l: any) => l !== listener);
        }
    }
    dispatch({ type: '@@redux/INIT' });
    return {
        getState,
        dispatch,
        subscribe
    }
}
export default createStore;