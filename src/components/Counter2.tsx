// import { Component } from "react"
import actionCreators from "../store/actionCreators/counterAction2"
import { useSelector, useBoundDispatch } from "../react-redux";
function Counter2() {
    const { number } = useSelector((state: { counter2: any; }) => state.counter2);
    const { add, minus } = useBoundDispatch(actionCreators);
    return (
        <div>
            <p>{number}</p>
            <button onClick={() => add(0)}>+</button>
            <button onClick={() => minus(1)}>-</button>
        </div>
    )
}
export default Counter2;
// interface Counter2Props {
//     number: number;
//     add: (amount: number) => void;
//     minus: (amount: number) => void;
// }
// class Counter2 extends Component<Counter2Props> {
//     render() {
//         return (
//             <div>
//                 <p>{this.props.number}</p>
//                 <button onClick={() => this.props.add(5)}>+</button>
//                 <button onClick={() => this.props.minus(1)}>-</button>
//             </div>
//         )
//     }
// }
// const mapStateToProps = (state: { counter2: any; }) => state.counter2;
// const mapDispatchToProps = (dispatch: any) => bindActionCreators(actionCreators, dispatch);
// export default connect(mapStateToProps, mapDispatchToProps)(Counter2);