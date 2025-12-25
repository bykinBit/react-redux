function applyMiddleware(logger: any) {
    return function (createStore: any) {
        return function (reducer: any) {
            const store = createStore(reducer);
            const middlewareAPI = { getState: store.getState }
            const newDispatch = logger(middlewareAPI)(store.dispatch);
            store.dispatch = newDispatch;
            return store;
        }
    }
}
export default applyMiddleware;