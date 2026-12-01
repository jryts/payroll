import React from 'react'

import {
  Dashboard
} from "./modules/home";

import {
  LeaveList,
  LeaveApplication
} from "./modules/myleaves"
import MyAccount from './modules/myaccount/views';

import {
  FormLists
} from "./modules/hrforms";
import { SpmsList, SpmsApplication } from './modules/spms';


const empRoutes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard },
  { path: '/my-leaves', name: 'LeaveList', component: LeaveList },
  { path: '/apply-leave', name: 'LeaveApplication', component: LeaveApplication },
  { path: '/myaccount', name: 'MyAccount', component: MyAccount },

  { path: '/forms', name: 'Forms', component: FormLists },
  { path: '/my-Spms', name: 'SpmsList', component: SpmsList },
  { path: '/apply-spms', name: 'SpmsApplication', component: SpmsApplication },

]

export default empRoutes
