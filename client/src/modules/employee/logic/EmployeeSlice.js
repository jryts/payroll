import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../../api';
import { isObject, _decodeData, _catch, _return } from "../../../api/helpers";
import { reset } from "../../../modules/login/logic/LoginSlice";

export const getEmployees = createAsyncThunk(
    'employee/getEmployees', // function name to call in login screen
    async ({  token }, thunkAPI) => {
        try {
            const response = await api.get('employees/getEmployees',token);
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

export const getEmpByStatus = createAsyncThunk(
    'employee/getEmployees', // function name to call in login screen
    async ({  token,body }, thunkAPI) => {
        try {
            const response = await api.post('employees/getEmpByStatus',body,token);
            //console.log('getEmpByStatus reponse : ', response);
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

export const getDepartments = createAsyncThunk(
    'employee/getDepartments', // function name to call in login screen
    async ({ token }, thunkAPI) => {
        try {
            const response = await api.get('employees/getDepartments',token);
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

export const getEmployeeTypes = createAsyncThunk(
    'employee/getEmployeeTypes', // function name to call in login screen
    async ({token }, thunkAPI) => {
        try {
            const response = await api.get('employees/getEmployeeTypes',token);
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

export const getRoles = createAsyncThunk(
    'employee/getRoles', // function name to call in login screen
    async ({  token }, thunkAPI) => {
        try {
            const response = await api.get('employees/getRoles', token);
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
    employees: [],
    departments: [],
    employeesTypes: [],
    roles: [],
    isFetching: false,
    isError: false
}


const EmployeeSlice = createSlice({
    name: 'employee',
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
        //getEmpByStatus
        [getEmpByStatus.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.employees = payload.apiRet;
            state.isFetching = false;
        },
        [getEmpByStatus.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getEmpByStatus.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },

        //getEmployees
        [getEmployees.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.employees = payload.apiRet;
            state.isFetching = false;
        },
        [getEmployees.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getEmployees.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },
        //getDepartments
        [getDepartments.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.departments = payload.apiRet;
            state.isFetching = false;
        },
        [getDepartments.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getDepartments.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },
        //getEmployeeTypes
        [getEmployeeTypes.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.employeesTypes = payload.apiRet;
            state.isFetching = false;
        },
        [getEmployeeTypes.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getEmployeeTypes.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },
        //getRoles
        [getRoles.fulfilled]: (state, { payload }) => {
            state.isError = false;
            state.roles = payload.apiRet;
            state.isFetching = false;
        },
        [getRoles.rejected]: (state, { payload }) => {
            state.isFetching = false;
            state.isError = true;
        },
        [getRoles.pending]: (state) => {
            state.isFetching = true;
            state.isError = false;
        },

    },
});

export const { ADD_STATE, UPDATE_STATE, FETCH_STATE, REMOVE_STATE, TRUE_FALSE_STATE } = EmployeeSlice.actions;

export default EmployeeSlice.reducer;




export const updateStatus = async ({ token, count,status }) => {
    const body = JSON.stringify({count:count,status:status});
     const response = await api.post('employees/updateStatus',body,token);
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

export const updateInfo= async ({ token, count,body }) => {
    const _body = JSON.stringify(body);

    console.log(_body);
     const response = await api.post('employees/updateInfo',_body,token);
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
   
   export const getUser = async ({ token, count }) => {
     const response = await api.get(`users/id/${count}`,token);
     let data  = await response.json();
     if (response.status === 200) {
          let _data = await _decodeData(data);
          return {
            status : 200,
            data : _data
          };
     } else if (response.status === 400) {
         return {
           status : 400,
         };
     } else {
       return {
         status : 401,
       };
     }
   }
   