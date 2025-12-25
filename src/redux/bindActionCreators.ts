function bindActionCreator(actionCreator: any, dispatch: any) {
    return function (this: any, ...args: any[]) {
        dispatch(actionCreator.apply(this, args));
    };
}
function bindActionCreators(actionCreators: any, dispatch: any) {
    const boundActionCreators: any = {};
    for (let key in actionCreators) {
        const actionCreator = actionCreators[key];
        boundActionCreators[key] = bindActionCreator(actionCreator, dispatch);
    }
    return boundActionCreators;
}
export default bindActionCreators;
