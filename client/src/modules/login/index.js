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
import { api } from '../../api';
import CIcon from '@coreui/icons-react'
import { connect, useDispatch } from 'react-redux';
import { useHistory, Redirect } from 'react-router-dom';
import { loginUser, assignState } from './logic/LoginSlice';
import { _decodeData } from '../../api/helpers';
import { server } from 'src/api/local-environment';


// import textlogo from '../../../res/img/textlogo.png';

const state = {
  username: '',
  password: '',
  addReturn: { errors: undefined },
  isAdding: false
}

const Login = (props) => {

  const bg = require('../../assets/homepagepictures/bg.jpg');
  const logo = require('../../assets/homepagepictures/logo.png');
  const bgStyle = {
    width: '100%',
    height: '100%',
    backgroundImage: `url(${bg})`,
    backgroundSize: 'cover' 
  };
  const dispatch = useDispatch();
  const history = useHistory();
  const [{ username, password, addReturn, isAdding }, setState] = useState(state);

  const handleLogin = async () => {
    _setState('addReturn', { errors: undefined });
    _setState('isAdding', true);

    const body = JSON.stringify({
      "username": username,
      "password": password
    });
    console.log("login body", body);
    const response = await api.auth('login/adminLogin', body);
    let data = await response.json()
    console.log(data);
    if (response.status === 200) {
      let _data = await _decodeData(data);
  
      if (_data.Image !== null) {
        const parsedImage = JSON.parse(_data.Image);
        _data.Image = `${server}uploads/profiles/ids/${parsedImage[0]}`;

      }

      dispatch(assignState({ slicekey: 'logindata', value: _data }));
      dispatch(assignState({ slicekey: 'is_loggedin', value: true }));
      history.push('/');

    } else if (response.status === 400) {
      await _setState('addReturn', { errors: data.errors });
      await _setState('isAdding', false);
    } else {
      await _setState('addReturn', { errors: data.message });
      await _setState('isAdding', false);
    }
  }

  const _setState = (key, value) => {
    setState(prevState => ({ ...prevState, [key]: value }));
  }


  let errs = [];
  if (addReturn.errors !== undefined) {
    errs = addReturn.errors.map((val, key) => {
      if (val.msg == undefined) {
        return <span key={key}>{val} <br /></span>;
      } else {
        return <span key={key}>{val.msg} <br /></span>;
      }
    });
  }

  if (props.login.is_loggedin) {
    return <Redirect from="/login" to="/" />;
  }


  return (
    <div className="c-app c-default-layout flex-row align-items-center" style={bgStyle} >
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md="8">
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm method='post'>
                    <h1>Login</h1>
                    <p className="text-muted">Sign In to your account</p>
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
                      <CInput
                        type="text"
                        placeholder="Username"
                        autoComplete="Username"
                        value={username}
                        name="username"
                        onChange={(e) => _setState(e.target.name, e.target.value)}
                      />
                    </CInputGroup>
                    <CInputGroup className="mb-4">
                      <CInputGroupPrepend>
                        <CInputGroupText>
                          <CIcon name="cil-lock-locked" />
                        </CInputGroupText>
                      </CInputGroupPrepend>
                      <CInput
                        type="password"
                        placeholder="Password"
                        autoComplete="current-Password"
                        name="password"
                        value={password}
                        onChange={(e) => _setState(e.target.name, e.target.value)}
                      />
                    </CInputGroup>
                    <CRow>
                      <CCol xs="6">
                        <CButton type='button' style={{ background: "#346494", borderColor: "#346494" }} color="success" onClick={() => isAdding ? null : handleLogin()}>{isAdding ? "Sining in..." : "Login"}</CButton>{' '}
                      </CCol>
                      <CCol xs="6" className="text-right" >
                        <CButton to="/email" color="link" className="px-0">Forgot Password?</CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
              <CCard className="text-white bg-secondary py-5 d-md-down-none" style={{ width: '44%' }}>
                <CCardBody className="text-center">
                  <div>
                    <img src={logo} alt=""
                      className="c-sidebar-brand-full"
                      name="logo-negative"
                      width='100%'
                    />
                    {/* <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut
                      labore et dolore magna aliqua.</p> */}
                  </div>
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

export default connect(getState, null)(Login);
