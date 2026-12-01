

import {
  EmployeeList
} from "../src/modules/employee";

import {
  Dashboard
} from "../src/modules/home";

import {
  FormLists
} from "./modules/hrforms";

import {
  Biometrics
} from "./modules/biometrics";

import {
  LeaveApplications
} from "./modules/leaveapplications";

import {
  LeaveList,
  LeaveApplication
} from "./modules/myleaves"

import {
  LeaveCredentials
} from "./modules/leavecredentials";

//import { Spms } from "./modules/spms";

import MyAccount from './modules/myaccount/views';
import { SpmsList, SpmsApplication } from './modules/spms';

const routes = [
  { path: '/', exact: true, name: 'Home' },
  { path: '/dashboard', name: 'Dashboard', component: Dashboard },
  { path: '/forms', name: 'Forms', component: FormLists },
  { path: '/employees', name: 'Employee', component: EmployeeList },
  { path: '/spms', name: 'Spms', component: SpmsList },
  { path: '/leave-creds', name: 'LeaveCredentials', component: LeaveCredentials },
  { path: '/Leave-applications', name: 'LeaveApplications', component: LeaveApplications },
  
  { path: '/my-leaves', name: 'LeaveList', component: LeaveList },
  { path: '/apply-leave', name: 'LeaveApplication', component: LeaveApplication },
  { path: '/biometrics', name: 'Biometrics', component: Biometrics },
  { path: '/myaccount', name: 'MyAccount', component: MyAccount },
  { path: '/my-Spms', name: 'SpmsList', component: SpmsList },
  { path: '/apply-spms', name: 'SpmsApplication', component: SpmsApplication },
]

export default routes
