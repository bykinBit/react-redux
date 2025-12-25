import { Component, useContext, useLayoutEffect, useMemo, useReducer } from "react";
import ReactReduxContext from "./ReactReduxContext";
import { bindActionCreators } from "../redux";
function connect(mapStateToProps: any, mapDispatchToProps?: any) {
    return function (OldComponent: any) {
        return function NewComponent(props: any) {
            const context = useContext(ReactReduxContext);
            if (!context) {
                throw new Error('Component must be wrapped in a <Provider>');
            }
            const { store } = context;
            const { dispatch, getState, subscribe } = store;
            const prevState = getState();
            const stateProps = useMemo(() => {
                return mapStateToProps(prevState)
            }, [prevState]);
            const dispatchProps = useMemo(() => {
                let dispatchProps = {} as any;
                if (typeof mapDispatchToProps === 'function') {
                    dispatchProps = mapDispatchToProps(dispatch);
                } else if (typeof mapDispatchToProps === 'object') {
                    dispatchProps = bindActionCreators(mapDispatchToProps, dispatch);
                } else {
                    dispatchProps = { dispatch };
                }
                return dispatchProps;
            }, [dispatch]);
            const [_, forceUpdate] = useReducer(x => x + 1, 0);
            useLayoutEffect(() => {
                return subscribe(forceUpdate)
            }, []);
            return <OldComponent {...props} {...stateProps} {...dispatchProps} />
        }
    }
}
// function connect(mapStateToProps: any, mapDispatchToProps: any) {
//     return function (OldComponent: any) {
//         return class extends Component {
//             static contextType = ReactReduxContext;
//             dispatch: any;
//             unsubscribe: any;
//             constructor(props: any, context: any) {
//                 super(props, context);
//                 const { store } = context;
//                 const { dispatch, getState, subscribe } = store;
//                 this.state = mapStateToProps(getState());
//                 let diapatchProps;
//                 if (typeof mapDispatchToProps === 'function') {
//                     diapatchProps = mapDispatchToProps(dispatch);
//                 } else if (typeof mapDispatchToProps === 'object') {
//                     diapatchProps = bindActionCreators(mapDispatchToProps, dispatch);
//                 }
//                 this.dispatch = diapatchProps;
//                 this.unsubscribe = subscribe(() => {
//                     this.setState(mapStateToProps(getState()));
//                 });
//             }
//             componentWillUnmount() {
//                 this.unsubscribe();
//             }
//             render() {
//                 return <OldComponent {...this.state} {...this.props} {...this.dispatch} />
//             }
//         }
//     }
// }
export default connect;