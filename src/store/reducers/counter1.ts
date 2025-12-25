import * as actionTypes from '../actionTypes'
function reducer(state: any = { number: 0 }, action: any) {
    switch (action.type) {
        case actionTypes.ADD1:
            if (!action.error) {
                return { number: state.number + (action.payload) }
            }
            return state;
        case actionTypes.MINUS1:
            return { number: state.number - (action.payload) }
        default:
            return state;
    }
}
export default reducer;