import React from 'react'
import {
  CHeader,
  CToggler,
  CHeaderBrand,
  CHeaderNav,
  CHeaderNavItem,
  CHeaderNavLink,
  CSubheader,
  CBreadcrumbRouter,
  CLink
} from '@coreui/react'
import { connect, useSelector,useDispatch } from 'react-redux'
import CIcon from '@coreui/icons-react'
// routes config

import routes from '../routes'

import empRoutes from '../empRoutes'

import { assignState } from './TheSidebarSlice';

import {
  TheHeaderDropdown,
} from './index'

const TheHeader = (props) => {
  const dispatch = useDispatch()
  const { sidebarShow } = props.sidebar;
  const { logindata } = useSelector(state => state.login)

  const _routes = (logindata.departmentName === "Hrd" || logindata.departmentName === "HRD") ? routes : empRoutes

  const toggleSidebar = () => {
    const val = [true, 'responsive'].includes(sidebarShow) ? false : 'responsive'
    dispatch(assignState({ slicekey: 'sidebarShow', value: val }))
  }

  const toggleSidebarMobile = () => {
    const val = [false, 'responsive'].includes(sidebarShow) ? true : 'responsive'
    dispatch(assignState({ slicekey: 'sidebarShow', value: val }))
  }
  return (
    <CHeader withSubheader>
      <CToggler
        inHeader
        className="ml-md-3 d-lg-none"
        onClick={toggleSidebarMobile}
      />
      <CToggler
        inHeader
        className="ml-3 d-md-down-none"
        onClick={toggleSidebar}
      />
      <CHeaderBrand className="mx-auto d-lg-none" to="/">
        {/* <CIcon name="logo" height="48" alt="Logo"/>
         */}
        {/* <img src={textlogo} alt=""
          className="c-sidebar-brand-full"
          name="logo-negative"
          height={60} /> */}
      </CHeaderBrand>

      <CHeaderNav className="d-md-down-none mr-auto">
        {/* <CHeaderNavItem className="px-3">
          <CHeaderNavLink to="/admins"><CIcon name="cil-user" alt="Admins" /> &nbsp;Admins</CHeaderNavLink>
        </CHeaderNavItem> */}
      </CHeaderNav>

      <CHeaderNav className="px-3">
        <TheHeaderDropdown />
      </CHeaderNav>

      <CSubheader className="px-3 justify-content-between">
        <CBreadcrumbRouter
          className="border-0 c-subheader-nav m-0 px-0 px-md-3"
          routes={_routes}
        />
      </CSubheader>
    </CHeader>
  )
}


const getStates = (state) => {
  return {
    sidebar: state.sidebar
  }
}
export default connect(getStates, null)(TheHeader);
