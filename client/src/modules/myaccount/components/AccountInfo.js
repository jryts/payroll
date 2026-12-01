import React, { useState, useEffect } from 'react'
import {
    CButton,
    CForm,
    CFormGroup,
    CCardFooter,
    CLabel,
    CInvalidFeedback,
    CValidFeedback,
    CInput,
    CAlert,
    CSelect,
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { connect, useDispatch } from 'react-redux';
import Toasters from '../../../common/Toasters';
import { api } from '../../../api';
import { _decodeData } from '../../../api/helpers';
import { Token } from '../../../api/constants';


const AccountInfo = (props) => {
    const dispatch = useDispatch();
    const token = Token();
    const { profiledata, _getProfile } = props;

    const [CurrentPassword, setCurrentPassword] = useState('');
    const [password, setpassword] = useState('');
    const [confirmpassword, setconfirmpassword] = useState('');

    const [toaster, showToaster] = useState(false);
    const [toasterTitle, setToasterTitle] = useState(false);
    const [toasterMsg, setToasterMsg] = useState(false);
    const [success, setSuccess] = useState(true);
    const [addReturn, setAddReturn] = useState({ errors: undefined });
    const [isAdding, setisAdding] = useState(false);
    let errs = [];
    if (addReturn.errors !== undefined) {
        errs = addReturn.errors.map((val, key) => {
            return <span key={key}>{val.msg} <br /></span>;
        });
    }


    const submitChanges = async () => {
        setisAdding(true);
        setAddReturn({ errors: undefined });
        const body = JSON.stringify({
            CurrentPassword: CurrentPassword,
            NewPassword: password,
            ConfirmPassword: confirmpassword,
            id: profiledata.fkCount
        });

        const response = await api.post('account/resetPassword', body, token);

        let data = await response.json();
        if (response.status === 200) {
            let _data = await _decodeData(data);
            _getProfile();
            showToaster(true);
            successSaving();
            setisAdding(false);
            setSuccess(true);
            tosterMsg('Updating of Password', 'Password successfully udpated', true);
            setisAdding(false);
            setCurrentPassword('')
            setconfirmpassword('')
            setpassword('')

        } else if (response.status === 401) {
            setisAdding(false);
            tosterMsg('Updating of Password', 'Incorrect Current Password', false);
            setCurrentPassword('')
        } else {
            setisAdding(false);
            setAddReturn({ errors: data.errors });
        }

    }



    const successSaving = () => {
        setToasterMsg('Success Saving Profile');
        setToasterTitle('Update Profile');
        setTimeout(() => {
            showToaster(false);
        }, 3000);
    }

    const tosterMsg = (title, msg, bool) => {
        showToaster(true);
        setToasterTitle(title);
        setToasterMsg(msg);
        setSuccess(bool);
        setTimeout(() => {
            showToaster(false);
        }, 3000);
    }


    const params = {
        toaster: toaster,
        title: toasterTitle,
        msg: toasterMsg,
        bgColor: success ? "#2EB85C" : "#DE6D70"
    }
    return (
        <>

            <CForm className="was-validated" >
                {addReturn.errors !== undefined ?
                    <CAlert color="danger" closeButton >
                        {errs}
                    </CAlert>
                    : undefined}

                <CFormGroup>
                    <CLabel htmlFor="Email">Current Password</CLabel>
                    <CInput className="form-control-warning" id="Email" required type="password" placeholder="Current Password" value={CurrentPassword} name="CurrentPassword" onChange={(e) => setCurrentPassword(e.target.value)} />
                    <CInvalidFeedback className="help-block">
                        Title is Required
                    </CInvalidFeedback>
                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                </CFormGroup>

                <CFormGroup>
                    <CLabel htmlFor="Password">New Password</CLabel>
                    <CInput className="form-control-warning" id="Password" type="password" required placeholder="Password" value={password} name="password" onChange={(e) => setpassword(e.target.value)} />
                </CFormGroup>

                <CFormGroup>
                    <CLabel htmlFor="Confirm_Password">Confirm Password</CLabel>
                    <CInput className="form-control-warning" id="Confirm_Password" type="password" required placeholder="Confirm Password" value={confirmpassword} name="confirmpassword" onChange={(e) => setconfirmpassword(e.target.value)} />
                </CFormGroup>
            </CForm>
            <CCardFooter>
                <CButton
                    type="submit"
                    size="sm"
                    color="success"
                    onClick={() => isAdding ? null : submitChanges()}>
                    <CIcon name="cil-scrubber" />
                    {isAdding ? "Saving..." : "Submit Changes"}
                </CButton>
            </CCardFooter>
            <Toasters  {...params} />
        </>
    )
}


export default AccountInfo;
