import React from 'react'
import CIcon from '@coreui/icons-react';
import FontAwesomes from '../common/Fonts';

const _nav = [
  {
    _tag: 'CSidebarNavItem',
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon name="cil-speedometer" customClasses="c-sidebar-nav-icon" />
  },
  {
    _tag: 'CSidebarNavTitle',
    _children: ['Components']
  },
  {
    _tag: 'CSidebarNavItem',
    name: 'Employee',
    to: '/employees',
    icon: <FontAwesomes icon="faUserFriends" size="sm" color="#000" style={{ marginRight: 27 }} />
  },
  {
    _tag: 'CSidebarNavItem',
    name: 'Leave Credentials',
    to: '/leave-creds',
    icon: <FontAwesomes icon="faCertificate" size="sm" color="#000" style={{ marginRight: 27 }} />
  },
  {
    _tag: 'CSidebarNavItem',
    name: 'Leave Applications',
    to: '/Leave-applications',
    icon: <FontAwesomes icon="faList" size="sm" color="#000" style={{ marginRight: 27 }} />
  },
  {
    _tag: 'CSidebarNavItem',
    name: 'Apply Leave',
    to: '/apply-leave',
    icon: <FontAwesomes icon="faBookOpen" size="sm" color="#000" style={{ marginRight: 27 }} />
  },
  {
    _tag: 'CSidebarNavItem',
    name: 'My leaves',
    to: '/my-leaves',
    icon: <FontAwesomes icon="faUserFriends" size="sm" color="#000" style={{ marginRight: 27 }} />
  },
  {
    _tag: 'CSidebarNavItem',
    name: 'Forms',
    to: '/forms',
    icon: <FontAwesomes icon="faTags" size="sm" color="#000" style={{ marginRight: 27 }} />
  },
  {
    _tag: 'CSidebarNavItem',
    name: 'Spms',
    to: '/spms',
    icon: <FontAwesomes icon="faBookOpen" size="sm" color="#000" style={{ marginRight: 27 }} />
  },
  {
    _tag: 'CSidebarNavItem',
    name: 'Apply SPMS',
    to: '/apply-spms',
    icon: <FontAwesomes icon="faBookOpen" size="sm" color="#000" style={{ marginRight: 27 }} />
  },
  // {
  //   _tag: 'CSidebarNavItem',
  //   name: 'Biometrics',
  //   to: '/biometrics',
  //   icon: <FontAwesomes icon="faUsersCog" size="sm" color="#000" style={{ marginRight: 27 }} />
  // },
  // {
  //   _tag: 'CSidebarNavTitle',
  //   _children: ['Settings']
  // },
  // {
  //   _tag: 'CSidebarNavItem',
  //   name: 'Logout',
  //   to: '/logout',
  //   icon: <FontAwesomes icon="faSignOutAlt" size="sm" color="#000" style={{ marginRight: 27 }} />
  // },
]

export default _nav;
