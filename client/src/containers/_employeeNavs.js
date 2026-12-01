import React from 'react'
import CIcon from '@coreui/icons-react';
import FontAwesomes from '../common/Fonts';

const _employeeNavs = [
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
    name: 'My Spms',
    to: '/my-Spms',
    icon: <FontAwesomes icon="faBookOpen" size="sm" color="#000" style={{ marginRight: 27 }} />
  },
  {
    _tag: 'CSidebarNavItem',
    name: 'Apply SPMS',
    to: '/apply-spms',
    icon: <FontAwesomes icon="faBookOpen" size="sm" color="#000" style={{ marginRight: 27 }} />
  },
]

export default _employeeNavs;
