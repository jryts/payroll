import React, { useState, useEffect } from 'react'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CInput,
  CInputGroup,
  CInputGroupPrepend,
  CInputGroupText,
  CRow,
  CAlert
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { connect, useDispatch } from 'react-redux';
import { useHistory, Redirect } from 'react-router-dom';
import {api} from '../../../api';

const Email = (props) => {
  const history = useHistory();
  const [email, setEmail] = useState('');
  const [addReturn, setAddReturn] = useState({ errors: undefined });

  const dispatch = useDispatch();
  
  const verifyEmail = async() => {
    const body = JSON.stringify({
      email: email
    });
    console.log(body);
    const response = await api.post('login/verifyEmail', body);
    let data = await response.json();
    if (response.status === 200) {
        console.log('data',data);
        setAddReturn({ errors: undefined });
        history.push({
          pathname: '/code',
          ...data._users_
        });
    }else{
      console.log('data',data);
      setAddReturn(data);
    }
  }

  let errs = [];
    if (addReturn.errors !== undefined) {
        errs = addReturn.errors.map((val, key) => {
            return <span key={key}>{val.msg} <br /></span>;
        });
    }

  if (props.login.is_loggedin) {
    return <Redirect from="/email" to="/" />;
  }

  return (
    <div className="c-app c-default-layout flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md="8">
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm method='post'>
                    <h1>Email Verification</h1>
                    <p className="text-muted">Enter your new password</p>
                    {addReturn.errors !== undefined ?
                    <CAlert color="danger" closeButton >
                        {errs}
                    </CAlert>
                    : undefined}
                    <CInputGroup className="mb-3">
                      <CInputGroupPrepend>
                        <CInputGroupText>
                          <CIcon name="cil-user" />
                        </CInputGroupText>
                      </CInputGroupPrepend>
                      <CInput type="text" placeholder="email" autoComplete="email" value={email} name="email" onChange={(e) => setEmail(e.target.value)} />
                    </CInputGroup>
                    <CRow>
                      <CCol xs="6">
                        <CButton color="success" className="px-4" onClick={()=>verifyEmail()}>
                          Submit
                        </CButton>
                      </CCol>
                      <CCol xs="6" className="text-right">
                        <CButton to="/login" color="link" className="px-0">Back</CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )

}

const getState = (state) => {
  return {
    login: state.login
  }
}

export default connect(getState, null)(Email);