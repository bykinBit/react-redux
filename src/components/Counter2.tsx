import { Component } from "react"
import { bindActionCreators } from "../redux"
import actionCreators from "../store/actionCreators/counterAction2"
import { connect } from "../react-redux";
interface AppState {
    number: number;
}
class Counter2 extends Component<{}, AppState> {
    render() {
        return (
            <div>
                <p>{this.props.number}</p>
                <button onClick={() => this.props.add(5)}>+</button>
                <button onClick={() => this.props.minus(1)}>-</button>
            </div>
        )
    }
}
const mapStateToProps = (state: { counter2: any; }) => state.counter2;
const mapDispatchToProps = (dispatch: any) => bindActionCreators(actionCreators, dispatch);
export default connect(mapStateToProps, mapDispatchToProps)(Counter2);