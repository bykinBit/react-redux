import ReactReduxContext from "./ReactReduxContext";
export default function ({ store, children }: any) {
    return (
        <ReactReduxContext.Provider value={{ store }}>
            {children}
        </ReactReduxContext.Provider>
    )
}