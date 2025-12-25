function thunk({ getState, dispatch }: any) {
    return function (next: any) {
        return function (action: any) {
            if (typeof action === 'function') {
                return action(dispatch, getState);
            }
            return next(action);
        }
    }
}
export default thunk;