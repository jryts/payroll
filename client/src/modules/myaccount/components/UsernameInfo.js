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
import { useSelector, useDispatch } from 'react-redux';
import Toasters from '../../../common/Toasters';
import { api } from '../../../api';
import { _decodeData } from '../../../api/helpers';
import { Token } from '../../../api/constants';
import { assignState } from "../../login/logic/LoginSlice";


const UsernameInfo = (props) => {
    const dispatch = useDispatch();
    const token = Token();
    const { profiledata, _getProfile } = props;
    const { logindata } = useSelector(state => state.login);
    const [Username, setUsername] = useState('');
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
            Username: Username,
            id: profiledata.fkCount
        });

        const response = await api.post('account/resetUsername', body, token);

        let data = await response.json();
        if (response.status === 200) {
            let _data = await _decodeData(data);
            const nwData = { ...logindata };
            nwData.username = Username;
            dispatch(assignState({ slicekey: 'logindata', value: nwData }));
            _getProfile();
            showToaster(true);
            successSaving();
            setisAdding(false);
            setSuccess(true);
            tosterMsg('Updating of Username', 'Username successfully udpated', true);
            setisAdding(false);
            setUsername('')

        } else if (response.status === 400) {
            setisAdding(false);
            tosterMsg('Updating of Username', 'error updatting Username', false);
            setUsername('')
            setAddReturn({ errors: data.errors });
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
                    <CLabel htmlFor="Username">Enter New Username</CLabel>
                    <CInput
                        className="form-control-warning"
                        id="Username"
                        required type="text"
                        placeholder="Username"
                        value={Username}
                        name="Username"
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <CInvalidFeedback className="help-block">
                        Username is Required
                    </CInvalidFeedback>
                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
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


export default UsernameInfo;
