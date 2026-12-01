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
    CInputFile
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import { connect, useDispatch, useSelector } from 'react-redux';
import Toasters from '../../../common/Toasters';
import { api } from '../../../api';
import { _decodeData } from '../../../api/helpers';
import { Token } from '../../../api/constants';


const BasicInfo = (props) => {
    const dispatch = useDispatch();
    const token = Token();
    const { profiledata, _getProfile } = props;

    const [avatar_img, setavatar_img] = useState('');

    const [toaster, showToaster] = useState(false);
    const [toasterTitle, setToasterTitle] = useState(false);
    const [toasterMsg, setToasterMsg] = useState(false);
    const [success, setSuccess] = useState(true);
    const [addReturn, setAddReturn] = useState({ errors: undefined });
    const [isAdding, setisAdding] = useState(false);

    const [state, setState] = useState({});

    const {
        address,
        birthdate,
        firstname,
        lastname,
        pagibig,
        philhealth,
        sss,
        tin,
        email,
        middlename
    } = state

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

    useEffect(() => {
        setState({
            ...state,
            ...profiledata
        })
    }, [profiledata]);


    const handleChange = (name, value) => {
        setState({
            ...state,
            [name]: value
        })
    }



    const submitChanges = async () => {
        setisAdding(true);
        setAddReturn({ errors: undefined });

        const body = new FormData();
        body.append('file', avatar_img);
        body.append('birthdate', birthdate);
        body.append('firstname', firstname);
        body.append('lastname', lastname);
        body.append('email', email);
        body.append('middlename', middlename);
        body.append('pagibig', pagibig);
        body.append('philhealth', philhealth);
        body.append('sss', sss);
        body.append('tin', tin);
        body.append('address', address);
        body.append('fkCount', profiledata.fkCount);

        const response = await api.upload('account/updateAccount', body, token);
        let data = await response.json();

        console.log('response', response);
        if (response.status === 200) {
            _getProfile();
            showToaster(true);
            successSaving();
            setisAdding(false);
            setSuccess(true);
            tosterMsg('Updating of Profile', 'Account successfully updated', true);

            setisAdding(false);

        } else {
            tosterMsg('Updating of Profile', 'Something went wrong', false);
            setAddReturn({ errors: data.errors });
            setisAdding(false);
            showToaster(true);
            setSuccess(false);
            errorSaving();
        }
    }

    const errorSaving = () => {
        setToasterMsg('Something went wrong');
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



    const successSaving = () => {
        setToasterMsg('Success Saving Profile');
        setToasterTitle('Update Profile');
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


    console.log('profiledata', profiledata);

    return (
        <>
            <CForm className="was-validated" >
                {addReturn.errors !== undefined ?
                    <CAlert color="danger" closeButton >
                        {errs}
                    </CAlert>
                    : undefined}

                <CFormGroup>
                    <CLabel htmlFor="Title">Firstname</CLabel>
                    <CInput
                        className="form-control-warning"
                        id="Firstname"
                        required
                        type="text"
                        placeholder="Firstname"
                        value={firstname || ""}
                        name="firstname"
                        onChange={(e) => handleChange(e.target.name, e.target.value)}
                    />
                    <CInvalidFeedback className="help-block">
                        Firstname is Required
                    </CInvalidFeedback>
                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                </CFormGroup>

                <CFormGroup>
                    <CLabel htmlFor="Title">Lastname</CLabel>
                    <CInput
                        className="form-control-warning"
                        id="Lastname"
                        required
                        type="text"
                        placeholder="Lastname"
                        value={lastname || ""}
                        name="lastname"
                        onChange={(e) => handleChange(e.target.name, e.target.value)}
                    />
                    <CInvalidFeedback className="help-block">
                        Lastname is Required
                    </CInvalidFeedback>
                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                </CFormGroup>

                <CFormGroup>
                    <CLabel htmlFor="Title">Middlename</CLabel>
                    <CInput
                        className="form-control-warning"
                        id="middlename"
                        required
                        type="text"
                        placeholder="middlename"
                        value={middlename || ""}
                        name="middlename"
                        onChange={(e) => handleChange(e.target.name, e.target.value)}
                    />
                    <CInvalidFeedback className="help-block">
                        middlename is Required
                    </CInvalidFeedback>
                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                </CFormGroup>

                <CFormGroup>
                    <CLabel htmlFor="Title">Email</CLabel>
                    <CInput
                        className="form-control-warning"
                        id="email"
                        required
                        type="email"
                        placeholder="email"
                        value={email || ""}
                        name="email"
                        onChange={(e) => handleChange(e.target.name, e.target.value)}
                    />
                    <CInvalidFeedback className="help-block">
                        email is Required
                    </CInvalidFeedback>
                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                </CFormGroup>

                <CFormGroup>
                    <CLabel htmlFor="Title">Address</CLabel>
                    <CInput
                        className="form-control-warning"
                        id="Address"
                        required
                        type="text"
                        placeholder="Address"
                        value={address || ""}
                        name="address"
                        onChange={(e) => handleChange(e.target.name, e.target.value)}
                    />
                    <CInvalidFeedback className="help-block">
                        Address is Required
                    </CInvalidFeedback>
                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                </CFormGroup>

                <CFormGroup>
                    <CLabel htmlFor="Title">Tin</CLabel>
                    <CInput
                        className="form-control-warning"
                        id="Tin"
                        required
                        type="text"
                        placeholder="Tin"
                        value={tin || ""}
                        name="tin"
                        onChange={(e) => handleChange(e.target.name, e.target.value)}
                    />
                    <CInvalidFeedback className="help-block">
                        Tin is Required
                    </CInvalidFeedback>
                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                </CFormGroup>
                <CFormGroup>
                    <CLabel htmlFor="Title">Pagibig</CLabel>
                    <CInput
                        className="form-control-warning"
                        id="Pagibig"
                        required
                        type="text"
                        placeholder="Pagibig"
                        value={pagibig || ""}
                        name="pagibig"
                        onChange={(e) => handleChange(e.target.name, e.target.value)}
                    />
                    <CInvalidFeedback className="help-block">
                        Pagibig is Required
                    </CInvalidFeedback>
                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                </CFormGroup>

                <CFormGroup>
                    <CLabel htmlFor="Title">Philhealth</CLabel>
                    <CInput
                        className="form-control-warning"
                        id="Philhealth"
                        required
                        type="text"
                        placeholder="Philhealth"
                        value={philhealth || ""}
                        name="philhealth"
                        onChange={(e) => handleChange(e.target.name, e.target.value)}
                    />
                    <CInvalidFeedback className="help-block">
                        Philhealth is Required
                    </CInvalidFeedback>
                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                </CFormGroup>

                <CFormGroup>
                    <CLabel htmlFor="Title">SSS</CLabel>
                    <CInput
                        className="form-control-warning"
                        id="SSS"
                        required
                        type="text"
                        placeholder="SSS"
                        value={sss || ""}
                        name="sss"
                        onChange={(e) => handleChange(e.target.name, e.target.value)}
                    />
                    <CInvalidFeedback className="help-block">
                        SSS is Required
                    </CInvalidFeedback>
                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                </CFormGroup>

                <CFormGroup>
                    <CLabel htmlFor="Title">Birthdate</CLabel>
                    <CInput type="date"
                        id="date-input"
                        name="birthdate"
                        placeholder="Birthdate"
                        defaultValue={birthdate || ""}
                        onChange={(e) => handleChange(e.target.name, e.target.value)}
                    />
                    <CInvalidFeedback className="help-block">
                        Birthdate is Required
                    </CInvalidFeedback>
                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                </CFormGroup>


                <CFormGroup>
                    <CLabel htmlFor="file-input"> Profile Image (optional)</CLabel>
                    <CInputFile id="file-input" name="avatar_img" onChange={(e) => setavatar_img(e.target.files[0])} />
                </CFormGroup>

            </CForm>
            <CCardFooter>
                <CButton
                    type="submit"
                    size="sm"
                    color="success"
                    onClick={() => submitChanges()}>
                    {/* onClick={() => isAdding ? null : submitChanges()}> */}
                    <CIcon name="cil-scrubber" />
                    {isAdding ? "Saving..." : "Submit Changes"}
                </CButton>
            </CCardFooter>
            <Toasters  {...params} />

        </>
    )
}


export default BasicInfo;
