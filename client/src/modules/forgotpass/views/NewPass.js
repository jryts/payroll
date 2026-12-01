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
import { api } from '../../../api';

const NewPass = (props) => {
    const history = useHistory();
    const [password, setpassword] = useState('');
    const [confirm_password, setconfirm_password] = useState('');
    const [addReturn, setAddReturn] = useState({ errors: undefined });
    const [success, setSuccess] = useState(false);
    const dispatch = useDispatch();
    const { fkCount ,forgotpasscode} = props.location;

    const updatePass = async () => {

        setSuccess(false);
        const body = JSON.stringify({
            password: password,
            user_id: fkCount,
            confirm_password: confirm_password,
            forgotpasscode: forgotpasscode
        });

        const response = await api.post('login/updatePass', body);
        let data = await response.json();
        if (response.status === 200) {
            console.log('data', data);
            setAddReturn({ errors: undefined });
            setSuccess(true);
        } else {
            console.log('data', data);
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
                                        <p className="text-muted">Note: You can only use the code once. If you forgot the new pass, please verify email again.</p>
                                        {addReturn.errors !== undefined ?
                                            <CAlert color="danger" closeButton >
                                                {errs}
                                            </CAlert>
                                            : undefined}
                                        {success?
                                            <CAlert color="success" closeButton >
                                              Password already updated
                                            </CAlert>
                                            : undefined}

                                        <CInputGroup className="mb-3">
                                            <CInputGroupPrepend>
                                                <CInputGroupText>
                                                    <CIcon name="cil-user" />
                                                </CInputGroupText>
                                            </CInputGroupPrepend>
                                            <CInput type="password" placeholder=" password" autoComplete="password" value={password} name="password" onChange={(e) => setpassword(e.target.value)} />
                                        </CInputGroup> 

                                        <CInputGroup className="mb-3">
                                            <CInputGroupPrepend>
                                                <CInputGroupText>
                                                    <CIcon name="cil-user" />
                                                </CInputGroupText>
                                            </CInputGroupPrepend>
                                            <CInput type="password" placeholder="confirm password" autoComplete="confirm_password" value={confirm_password} name="confirm_password" onChange={(e) => setconfirm_password(e.target.value)} />
                                        </CInputGroup>
                                        <CRow>
                                            <CCol xs="6">
                                                <CButton color="success" className="px-4" onClick={() => updatePass()}>
                                                    Submit
                                              </CButton>
                                            </CCol>
                                            <CCol xs="6" className="text-right">
                                                <CButton to="/login" color="link" className="px-0">Login now</CButton>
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

export default connect(getState, null)(NewPass);