function promise({ getState, dispatch }: any) {
    return function (next: any) {
        return function (action: any) {
            if (action.then && typeof action.then === 'function') {
                action.then((action: any) => dispatch(action));
            } else if (action.payload && action.payload.then && typeof action.payload.then === 'function') {
                action.payload
                    .then((result: any) => dispatch({ ...action, payload: result }))
                    .catch((error: any) => {
                        dispatch({ ...action, payload: error, error: true })
                        return Promise.reject(error)
                    });
            } else {
                next(action);
            }
        }
    }
}
export default promise;