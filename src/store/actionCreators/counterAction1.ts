import * as actionTypes from '../actionTypes'
const add = (payload: any) => ({ type: actionTypes.ADD1, payload });
const minus = (payload: any) => ({ type: actionTypes.MINUS1, payload });
export default {
    add,
    minus
}
