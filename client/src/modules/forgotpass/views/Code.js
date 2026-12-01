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

const Code = (props) => {
  const history = useHistory();
  const [code, setCode] = useState('');
  const [addReturn, setAddReturn] = useState({ errors: undefined });
  const dispatch = useDispatch();
  const {fkCount,email} = props.location;
  
  console.log(props.location);


  const verifyCode = async() => {
    const body = JSON.stringify({
        code: code,
        user_id: fkCount,
        email: email
    });

    const response = await api.post('login/verifyCode', body);
    let data = await response.json();
    if (response.status === 200) {
        console.log('data',data);
        setAddReturn({ errors: undefined });
        history.push({
            pathname: '/newpass',
            ...data._users_
          });
    }else{
      console.log('data',data);
      setAddReturn(data);
    }
  }

  const resendCode= async()=>{
      const body = JSON.stringify({
        email: email
      });
      console.log(body);
      const response = await api.post('login/verifyEmail', body);
      let data = await response.json();
  }

  let errs = [];
    if (addReturn.errors !== undefined) {
        errs = addReturn.errors.map((val, key) => {
            return <span key={key}>{val.msg} <br /></span>;
        });
    }

  if (props.login.is_loggedin) {
      return <Redirect from="/code" to="/" />;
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
                    <h1>Code Verification</h1>
                    <p className="text-muted">We have sent a code to your email address</p>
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
                      <CInput type="text" placeholder="code" autoComplete="code" value={code} name="code" onChange={(e) => setCode(e.target.value)} />
                    </CInputGroup>
                    
                    <CRow>
                      <CCol xs="10">
                          <CRow>
                              <CCol lg="3">
                                  <CButton color="success" className="px-4" onClick={()=>verifyCode()}> Submit </CButton>
                              </CCol>
                              <CCol lg="8" style={{display:'flex',justifyContent:'center',flexDirection:'row'}}>
                                  <span> Didn't received a code?  </span>
                                  <CButton style={{marginLeft:5,height:30}} size="sm" color="secondary" onClick={()=>resendCode()}> Resend code</CButton>
                              </CCol>
                          </CRow>
                      </CCol>
                      <CCol xs="2" className="text-right">
                         <CButton to="/login" color="link" className="px-0"> Back </CButton>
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

export default connect(getState, null)(Code);