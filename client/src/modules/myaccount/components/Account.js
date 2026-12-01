import React, { useState, useEffect } from 'react'
import {
  CTextarea,
  CButton,
  CCol,
  CRow,
  CForm,
  CFormGroup,
  CCardBody,
  CCardFooter,
  CLabel,
  CInvalidFeedback,
  CValidFeedback,
  CInput,
  CAlert,
  CSelect,
  CTabs,
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { connect, useDispatch } from 'react-redux';
import BasicInfo from './BasicInfo';
import AccountInfo from './AccountInfo';
import { api } from '../../../api';
import { _decodeData } from '../../../api/helpers';
import { Token } from '../../../api/constants';
import UsernameInfo from './UsernameInfo';
import { assignState } from 'src/modules/login/logic/LoginSlice';
import { server } from 'src/api/local-environment';

const Account = (props) => {
  const token = Token();
  const dispatch = useDispatch();
  const { logindata } = props.login;
  const [profiledata, setprofileData] = useState([]);

  let initdata = { ...logindata };

  useEffect(() => {
    _getProfile();
  }, [dispatch]);

  const _getProfile = async () => {


    const response = await api.get(`account/getAccount/${logindata.loggedinId}`, token);
    let data = await response.json();
    if (response.status === 200) {
      let _data = await _decodeData(data);
      if (_data.Image !== null) {
        const parsedImage = JSON.parse(_data.Image);
        initdata.Image = `${server}uploads/profiles/ids/${parsedImage[0]}`;
        console.log('initdata', initdata);
        dispatch(assignState({ slicekey: 'logindata', value: initdata }));
      }

      setprofileData(_data);
    }
  }


  return (
    <>
      <CRow>
        <CCol xs="12" sm="12">
          <CCardBody>
            <CTabs>
              <CNav variant="tabs">
                <CNavItem>
                  <CNavLink>
                    Basic Info
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink>
                    Reset Password
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink>
                    Reset Employee number/Username
                  </CNavLink>
                </CNavItem>
              </CNav>
              <CTabContent>
                <CTabPane>
                  {profiledata && <BasicInfo profiledata={profiledata} _getProfile={() => _getProfile()} />}
                </CTabPane>
                <CTabPane>
                  {profiledata && <AccountInfo profiledata={profiledata} _getProfile={() => _getProfile()} />}
                </CTabPane>
                <CTabPane>
                  {profiledata && <UsernameInfo profiledata={profiledata} _getProfile={() => _getProfile()} />}
                </CTabPane>
              </CTabContent>
            </CTabs>
          </CCardBody>
        </CCol>
      </CRow>
    </>
  )
}

const getStates = (state) => {
  return {
    login: state.login,
  }
}

export default connect(getStates, null)(Account);
