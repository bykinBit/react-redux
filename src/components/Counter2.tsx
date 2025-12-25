import { Component } from "react"
import { bindActionCreators } from "../redux"
import actionCreators from "../store/actionCreators/counterAction2"
import store from "../store";
const { add, minus } = bindActionCreators(actionCreators, store.dispatch);
interface AppState {
    number: number;
}
class Counter2 extends Component<{}, AppState> {
    subscribe: any;
    unsubscribe: any;
    constructor(props: any) {
        super(props);
        this.state = store.getState().counter2;
    }
    componentDidMount() {
        this.unsubscribe = store.subscribe(() => {
            this.setState({
                number: store.getState().counter2.number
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
                <button onClick={() => add(2)}>+</button>
                <button onClick={() => minus(1)}>-</button>
            </div>
        )
    }
}
export default Counter2;