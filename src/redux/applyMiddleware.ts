import compose from "./compose";

function applyMiddleware(...middlewares: any) {
    return function (createStore: any) {
        return function (reducer: any) {
            const store = createStore(reducer);
            let newDispatch: (arg0: any) => any;
            const middlewareAPI = {
                getState: store.getState,
                dispatch: (action: any) => newDispatch(action)
            }
            const chain = middlewares.map((middleware: any) => middleware(middlewareAPI));
            newDispatch = compose(...chain)(store.dispatch);
            store.dispatch = newDispatch;
            return store;
        }
    }
}
export default applyMiddleware;