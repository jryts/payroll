import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../../api';
import { isObject, _catch, _return } from "../../../api/helpers";
import { reset } from "../../../modules/login/logic/LoginSlice";



export const getLeaves = createAsyncThunk(
    'leave/getLeaves', // function name to call in Leave credentials screen
    async ({  token }, thunkAPI) => {
        try {
            const response = await api.get('leaves/getLeaves',token);
            let data = await response.json();
            if (response.status === 200) {
                return _return(data);
            } else {
                // call logout hhere
                return thunkAPI.dispatch(reset({}));
            }
        } catch (e) {
            return _catch(thunkAPI);
        }
    },
);

export const getMonetizedLeaves = createAsyncThunk(
    'leave/getMonetizedLeaves', // function name to call in Leave monetize screen
    async ({  token, body }, thunkAPI) => {
        try {
            const response = await api.post('leaves/getMonetizedLeaves', body, token);
            let data = await response.json();
            if (response.status === 200) {
                return _return(data);
            } else {
                // call logout hhere
                return thunkAPI.dispatch(reset({}));
            }
        } catch (e) {
            return _catch(thunkAPI);
        }
    },
);

export const getLeavesByEmpType = createAsyncThunk(
    'leave/getLeavesByEmpType', // function name to call in login screen
    async ({  token,body }, thunkAPI) => {
        try {
            const response = await api.post('leaves/getLeavesByEmpType',body,token);
            let data = await response.json();
            if (response.status === 200) {
                return _return(data);
            } else {
                // call logout hhere
                return thunkAPI.dispatch(reset({}));
            }
        } catch (e) {
            return _catch(thunkAPI);
        }
    },
);

export const getLeaveDetailsById = createAsyncThunk(
    'leave/getLeaveDetailsById', // function name to call in login screen
    async ({  token,body }, thunkAPI) => {
        try {
            const response = await api.post('leaves/getLeaveDetailsById',body,token);
            let data = await response.json();
            if (response.status === 200) {
                return _return(data);
            } else {
                // call logout hhere
                return thunkAPI.dispatch(reset({}));
            }
        } catch (e) {
            return _catch(thunkAPI);
        }
    },
);

export const getLeaveDetailsByStatus = createAsyncThunk(
    'leave/getLeaveDetailsByStatus', // function name to call in login screen
    async ({  token,body }, thunkAPI) => {
        try {
            const response = await api.post('leaves/getLeaveDetailsByStatus',body,token);
            let data = await response.json();
            if (response.status === 200) {
                return _return(data);
            } else {
                // call logout hhere
                return thunkAPI.dispatch(reset({}));
            }
        } catch (e) {
            return _catch(thunkAPI);
        }
    },
);

export const getLeaveStatuses = createAsyncThunk(
    'leave/getLeaveStatuses', 
    async ({  token,body }, thunkAPI) => {
        try {
            const response = await api.post('leaves/getLeaveStatuses',body,token);
            let data = await response.json();
            if (response.status === 200) {
                return _return(data);
            } else {
                // call logout hhere
                return thunkAPI.dispatch(reset({}));
            }
        } catch (e) {
            return _catch(thunkAPI);
        }
    },
);

export const getLeaveTypes = createAsyncThunk(
    'leave/getLeaveTypes', // function name to call in login screen
    async ({token }, thunkAPI) => {
        try {
            const response = await api.get('leaves/getLeaveTypes',token);
            let data = await response.json();
            if (response.status === 200) {
                return _return(data);
            } else {
                // call logout hhere
                return thunkAPI.dispatch(reset({}));
            }
        } catch (e) {
            return _catch(thunkAPI);
        }
    },
);

//////////////////////////////////////

const initialState = {
    leaves: [],
    leaveDetails: [],
    monetizedLeaves: [],
    leaveTypes: [],
    leaveStatuses: [],
    isFetching: false,
    isError: false
}


const LeaveSlice = createSlice({
    name: 'leave',
    initialState: initialState,
    reducers: {
        // non async reducer
        ADD_STATE: (state, action) => {
            // "data" object key is required from your component method
            // adding of object to array state
            const data = action.payload.data
            state[action.payload.slicekey].push(data)
        },
        UPDATE_STATE: (state, action) => {
            // updating of states using array index or object value (unique id from DB)
            // if is_idx===true the where param is an array index else where is an  object value of array (unique id from DB)
            const { slicekey, is_idx, where, objkey, where_value } = action.payload
            if (is_idx && isObject(objkey)) {
                for (const [key, value] of Object.entries(objkey)) {
                    state[slicekey][where][key] = value;
                }
            } else {
                const init_update = state[slicekey].find(init_update => init_update[where] === where_value)
                if (init_update && isObject(objkey)) {
                    for (const [key, value] of Object.entries(objkey)) {
                        init_update[key] = value
                    }
                }
            }
        },
        FETCH_STATE: (state, action) => {
            // fetching of json updates from db
            // or asigning of multiple json objects to states (will override the current states )
            const { slicekey, data } = action.payload
            state[slicekey] = data;
        },
        REMOVE_STATE: (state, action) => {
            // removing of states using array index or object value (unique id from DB)
            // if is_idx===true the where param is an array index else where is an  object value of array (unique id from DB)
            const { slicekey, where, objkey, is_idx } = action.payload
            if (is_idx) {
                state = state[slicekey].splice(where, 1);
            } else {
                state[slicekey].map((toRemove, idx) => {
                    if (toRemove[objkey] === where) {
                        state = state[slicekey].splice(idx, 1);
                    }
                })
            }
        },
        TRUE_FALSE_STATE: (state, action) => {
            // TOGGLE TRUE /FALSE
            const { slicekey } = action.payload;
            state[slicekey] = !slicekey
        },
    },
    extraReducers: {
        // async reducers
        //getLeavesById
        [getLeaveDetailsById.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.leaveDetails = payload.apiRet;
            state.isFetching = false;
        },
        [getLeaveDetailsById.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getLeaveDetailsById.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },
        //getLeavesByStatus
        [getLeaveDetailsByStatus.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.leaveDetails = payload.apiRet;
            state.isFetching = false;
        },
        [getLeaveDetailsByStatus.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getLeaveDetailsByStatus.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },
        //getLeavesByEmpType
        [getLeavesByEmpType.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.leaves = payload.apiRet;
            state.isFetching = false;
        },
        [getLeavesByEmpType.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getLeavesByEmpType.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },

        //getLeaves
        [getLeaves.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.leaves = payload.apiRet;
            state.isFetching = false;
        },
        [getLeaves.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getLeaves.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },
        //getLeaveTypes
        [getLeaveTypes.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.leaveTypes = payload.apiRet;
            state.isFetching = false;
        },
        [getLeaveTypes.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getLeaveTypes.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },
        //getMonetizedLeaves
        [getMonetizedLeaves.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.monetizedLeaves = payload.apiRet;
            state.isFetching = false;
        },
        [getMonetizedLeaves.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getMonetizedLeaves.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },

    },
});

export const { ADD_STATE, UPDATE_STATE, FETCH_STATE, REMOVE_STATE, TRUE_FALSE_STATE } = LeaveSlice.actions;

export default LeaveSlice.reducer;
  
export const updateStatus = async ({ token, count,status }) => {
    const body = JSON.stringify({count:count,status:status});
     const response = await api.post('leaves/updateStatus',body,token);
     if (response.status === 200) {
         let data  =await response.json();
         let _data = await _return(data);
         console.log(_data);
         if(_data.status){
           return true;
         }else{
           return false;
         }
   
     }else {
       return 401;
     }
}

export const generateMonthlyLeaves = async ({ token }) => {
    const body = JSON.stringify({earned:1.25});
    const response = await api.post('leaves/generateLeaveMonthly',body,token);
     
    if (response.status === 200) {
        let data = await response.json();
        let _data = await _return(data);
        console.log(_data);
        if (_data.status) {
            return true;
        } else {
            return false;
        }

    } else {
        return 401;
    }
}

  