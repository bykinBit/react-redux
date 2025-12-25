import { Component } from "react"
import { bindActionCreators } from "../redux"
import actionCreators from "../store/actionCreators/counterAction1"
import { connect } from "../react-redux";

interface Props {
    number: number;
    add: (n: number) => void;
    minus: (n: number) => void;
    dispatch?: (action: { type: string }) => void;
    thunkAdd: (n: number) => void;
    promiseAdd: (n: number) => void;
    promise2Add: (n: number) => void;
}

class Counter1 extends Component<Props> {
    render() {
        return (
            <div>
                <p>{this.props.number}</p>
                <button onClick={() => this.props.add(5)}>+</button>
                <button onClick={() => this.props.minus(1)}>-</button>
                <button onClick={() => this.props.dispatch?.({ type: 'MINUS1' })}>-</button>
                <button onClick={() => this.props.thunkAdd(5)}>thunkAdd</button>
                <button onClick={() => this.props.promiseAdd(3)}>promiseAdd</button>
                <button onClick={() => this.props.promise2Add(6)}>promise2Add</button>
            </div>
        )
    }
}
const mapStateToProps = (state: { counter1: any; }) => state.counter1;
const mapDispatchToProps = (dispatch: any) => bindActionCreators(actionCreators, dispatch);
export default connect(mapStateToProps, mapDispatchToProps)(Counter1);