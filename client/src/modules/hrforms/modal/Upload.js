import React, { useState, useEffect } from 'react'
import {
    CModalFooter,
    CValidFeedback,
    CInvalidFeedback,
    CButton,
    CForm,
    CInput,
    CAlert,
    CFormGroup,
    CLabel,
    CCol,
    CRow
} from '@coreui/react'
import { useDispatch, useSelector } from 'react-redux';
import { api } from '../../../api';
import { _inputErrorMsgs, _return } from '../../../api/helpers';
import { Token } from '../../../api/constants';
import { reset } from "../../login/logic/LoginSlice";
import { assignState, resetToaster } from '../../../common/CommonSlice';
import { getforms } from '../logic/FormSlice';
import { FontAwesomes } from '../../../common';
import Select from 'react-select';
import { format } from 'date-fns'



const Upload = (props) => {
    const token = Token();
    const dispatch = useDispatch();
    const [addReturn, setAddReturn] = useState(null);
    const [isAdding, setisAdding] = useState(false);
    const [state, setState] = useState({});

    const {
        Name,
        File,
    } = state


    const _saveFile = async () => {
        setAddReturn(null);
        setisAdding(true);

        const formData = new FormData();

        formData.append("Name", Name);
        formData.append("file", File);
        formData.append("fkEmpNUmber", "jecelle");

        const response = await api.upload('forms/upload', formData, token);
        let data = await response.json();


        console.log('data', data);

        if (response.status === 200) {
            let _data = await _return(data);
            if (_data.status) {
                props._getforms();
                await _showToaster({ title: 'ADDING OF FORM', msg: _data.msg, bgColor: "#346494" });
                await clearFields();
            } else {
                await setAddReturn(_data.msg);
                await _showToaster({ title: 'ADDING OF FORM', msg: "Something went wrong", bgColor: "#DE6D70" });
            }
        } else if (response.status === 400) {
            await setAddReturn(data.errors);
            await _showToaster({ title: 'ADDING OF FORM', msg: "Something went wrong", bgColor: "#DE6D70" });
        } else {
            dispatch(reset({}));
        }

    }

    const _onChange = (e) => {
        setState(prevState => ({ ...prevState, [e.target.name]: e.target.value }));
    }

    const _onChangeFile = (e) => {
        setState(prevState => ({ ...prevState, [e.target.name]: e.target.files[0] }));
    }


    const _showToaster = async (params) => {
        await setisAdding(false);
        const data = {
            toaster: true,
            title: params.title,
            msg: params.msg,
            bgColor: params.bgColor,
            autohide: true,
            autohideValue: 3000,
            position: "top-right"
        }
        await dispatch(assignState({ slicekey: 'Toaster', value: data }));
    }

    const clearFields = () => {
        setState({});

    }



    return (
        <>
            <CForm className="was-validated" >
                {addReturn !== null ?
                    <CAlert color="danger" >
                        {_inputErrorMsgs(addReturn)}
                    </CAlert>
                    : undefined}

                <CRow>

                    <CCol lg="12" >
                        <CFormGroup>
                            <CLabel htmlFor="Name">Name</CLabel>
                            <CInput
                                className="form-control-warning"
                                id="Name"
                                required
                                type="text"
                                placeholder="Name"
                                value={Name || ""}
                                name="Name"
                                onChange={_onChange}
                            />
                            <CInvalidFeedback className="help-block">
                                Name is Required
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>
                        </CFormGroup>

                        <CFormGroup>
                            <CLabel htmlFor="File">File</CLabel>
                            <CInput
                                className="form-control-warning"
                                id="File"
                                required
                                type="file"
                                placeholder="File"
                                name="File"
                                onChange={_onChangeFile}
                            />
                            <CInvalidFeedback className="help-block">
                                File is Required
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>
                        </CFormGroup>

                    </CCol>


                </CRow>

            </CForm>
            <CModalFooter>
                <CButton color="dark"
                    onClick={() => _saveFile()}
                    // onClick={() => !isAdding ? _saveFile() : null}
                    className="IconWrapper">
                    <FontAwesomes
                        icon={'faSave'}
                        size={'1x'}
                        color={'#fff'} />
                    {isAdding ? "Saving..." : "Save"}
                </CButton>{' '}
            </CModalFooter>
        </>
    )
}

export default Upload