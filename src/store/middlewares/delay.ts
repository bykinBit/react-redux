function delay() {
    return function (next: any) {
        return function (action: any) {
            setTimeout(() => {
                next(action);
            }, 1000);
        }
    }
}
export default delay;