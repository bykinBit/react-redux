import { Component } from "react"
import { bindActionCreators } from "../redux"
import actionCreators from "../store/actionCreators/counterAction1"
import store from "../store";
const { add, minus } = bindActionCreators(actionCreators, store.dispatch);
interface AppState {
    number: number;
}
class Counter1 extends Component<{}, AppState> {
    subscribe: any;
    unsubscribe: any;
    constructor(props: any) {
        super(props);
        this.state = store.getState().counter1;
    }
    componentDidMount() {
        this.unsubscribe = store.subscribe(() => {
            this.setState({
                number: store.getState().counter1.number
            });
        });
    }
    componentWillUnmount() {
        this.unsubscribe();
    }
    render() {
        return (
            <div>
                <p>{this.state.number}</p>
                <button onClick={() => add(5)}>+</button>
                <button onClick={() => minus(1)}>-</button>
            </div>
        )
    }
}
export default Counter1;