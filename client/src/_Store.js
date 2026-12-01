import { combineReducers } from 'redux';
import {
    persistStore,
    persistReducer,
    FLUSH,
    REHYDRATE,
    PAUSE,
    PERSIST,
    PURGE,
    REGISTER,
} from 'redux-persist';

import { configureStore, getDefaultMiddleware } from "@reduxjs/toolkit";
import storage from 'redux-persist/lib/storage'


import login from './modules/login/logic/LoginSlice';
import sidebar from './containers/TheSidebarSlice';
import common from './common/CommonSlice';
import employee from './modules/employee/logic/EmployeeSlice';
import myleave from './modules/myleaves/logic/MyleaveSlice'
import leave from './modules/leavecredentials/logic/LeaveSlice';
import leaveApplication from './modules/leaveapplications/logic/LeaveApplicationSlice';
import forms from './modules/hrforms/logic/FormSlice';
import mySpms from './modules/spms/logic/MySpmsSlice';




const rootReducer = combineReducers({
    login,
    common,
    employee,
    sidebar,
    myleave,
    leave,
    leaveApplication,
    forms,
    mySpms
});


const persistConfig = {
    key: 'root',
    storage: storage,
    whitelist: ['login'],
    timeout: null,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: getDefaultMiddleware({
        serializableCheck: false,
        // serializableCheck: {
        //   ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        // },
    }),
});


export const persistor = persistStore(store);
