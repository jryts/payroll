import React from 'react'
import {useDispatch,connect,useSelector } from 'react-redux'
import {
  CCreateElement,
  CSidebar,
  CSidebarBrand,
  CSidebarNav,
  CSidebarNavDivider,
  CSidebarNavTitle,
  CSidebarMinimizer,
  CSidebarNavDropdown,
  CSidebarNavItem,
} from '@coreui/react'

// sidebar nav config
import navigation from './_nav'
import empNavigation from './_employeeNavs'

// Slices
import {assignState} from './TheSidebarSlice';

const TheSidebar = (props) => {
  const dispatch = useDispatch()
  const {logindata} = useSelector(state=>state.login)
  const {sidebarShow} = props.sidebar;
  return (
    <CSidebar
      show={sidebarShow}
      onShowChange={(val) => dispatch(assignState({slicekey:'sidebarShow', value: val })) }
    >
      <CSidebarBrand className="d-md-down-none" to="/">
        {/* <img src={textlogo} alt=""
         className="c-sidebar-brand-full"
         name="logo-negative"
         style={{marginRight:120}}
         height={70}
         />
        <img src={logo} alt="" height={45} className="c-sidebar-brand-minimized"
          name="sygnet"/> */}
      </CSidebarBrand>
      <CSidebarNav>

        <CCreateElement
          items={(logindata.departmentName==="Hrd" || logindata.departmentName==="HRD" || logindata.departmentName==="hrd") 
                  ? navigation : empNavigation}
          components={{
            CSidebarNavDivider,
            CSidebarNavDropdown,
            CSidebarNavItem,
            CSidebarNavTitle
          }}
        />
      </CSidebarNav>
      <CSidebarMinimizer className="c-d-md-down-none"/>
    </CSidebar>
  )
}

const getStates =(state)=>{
  return {
    sidebar : state.sidebar
  }
}
export default connect(getStates,null) (TheSidebar);
