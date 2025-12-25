function compose(...funcs: any[]) {
    if (funcs.length === 0) {
        return (arg: any) => arg;
    }
    if (funcs.length === 1) {
        return funcs[0];
    }
    return funcs.reduce((a: any, b: any) => {
        return (arg: any) => a(b(arg));
    });
}
export default compose;