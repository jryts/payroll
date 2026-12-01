import React from 'react'
import {
  CDropdown,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
  CImg,
  CLabel
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { connect, useDispatch, useSelector } from 'react-redux';
import { reset } from "../modules/login/logic/LoginSlice";
import { useHistory } from 'react-router-dom';
import { DEFAULT_IMAGE_URI } from '../api/constants';

const TheHeaderDropdown = (props) => {
  const history = useHistory();
  const dispatch = useDispatch();
  const { logindata } = useSelector(state => state.login);
  return (
    <>
    <CLabel>
      <strong>
      {
        `${logindata.firstname}  ${logindata.lastname}`
      }
      </strong>
    </CLabel>
    <CDropdown
      inNav
      className="c-header-nav-items mx-2"
      direction="down"
    >
      <CDropdownToggle className="c-header-nav-link" caret={false}>
        <div className="c-avatar">
          <CImg
            src={props.profileimage === null ? DEFAULT_IMAGE_URI : props.profileimage}
            className="c-avatar-img"
            alt="user"
          />
        </div>
      </CDropdownToggle>
      <CDropdownMenu className="pt-0" placement="bottom-end">
        <CDropdownItem
          header
          tag="div"
          color="light"
          className="text-center"
        >
          <strong>Account</strong>
        </CDropdownItem>
        <CDropdownItem to="/myaccount">
          <CIcon name="cil-user" className="mfe-2" />Profile
        </CDropdownItem>
        <CDropdownItem divider />
        <CDropdownItem onClick={() => {
          dispatch(reset({}));
          history.push('/login');
        }}>
          <CIcon name="cil-lock-locked" className="mfe-2" />
          Sign Out
        </CDropdownItem>
      </CDropdownMenu>
    </CDropdown>

    </>
  )
}

const getStates = (state) => {
  return {
    profileimage: state.login.logindata.Image
  }
}

export default connect(getStates, null,)(TheHeaderDropdown);
