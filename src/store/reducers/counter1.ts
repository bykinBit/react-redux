import * as actionTypes from '../actionTypes'
function reducer(state: any = { number: 0 }, action: any) {
    console.log(action);
    switch (action.type) {
        case actionTypes.ADD1:
            return { number: state.number + (action.payload) }
        case actionTypes.MINUS1:
            return { number: state.number - (action.payload) }
        default:
            return state;
    }
}
export default reducer;