import * as actionTypes from '../actionTypes'
function reducer(state: any = { number: 0 }, action: any) {
    switch (action.type) {
        case actionTypes.ADD2:
            return { number: state.number + (action.payload) }
        case actionTypes.MINUS2:
            return { number: state.number - (action.payload) }
        default:
            return state;
    }
}
export default reducer;