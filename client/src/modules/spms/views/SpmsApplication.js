import React, { useState, useEffect } from 'react'
import { CModalFooter, CValidFeedback, CInvalidFeedback, CButton, CForm, CInput, CAlert, CFormGroup, CLabel, CCol, CButtonGroup, CRow, CSelect } from '@coreui/react'
import { useDispatch, useSelector } from 'react-redux';
import { api } from '../../../api';
import { _inputErrorMsgs, _return } from '../../../api/helpers';
import { Token } from '../../../api/constants';
import { reset } from "../../login/logic/LoginSlice";
import { assignState, resetToaster } from '../../../common/CommonSlice';
import { FontAwesomes } from '../../../common';
import Select from 'react-select';
import { format } from 'date-fns'
import {
    CCard,
    CCardBody,
    CCardHeader,
    CCardFooter,
    CTextarea
} from '@coreui/react';
import { calcBusinessDays } from 'src/api/utils';
import {getSpmsTypes} from '../logic/MySpmsSlice';




const spmsDetailsOption = {
    "2": [//Vacation
        "Within the Philippines",
        "Abroad",
    ],
    "8": [//Priveledge 
        "Within the Philippines",
        "Abroad",
    ],
    "10": [ //Study
        "Completion of Master's Degree",
        "BAR/Board Examination Review"
    ],
    "12": [ // Others
        "Monetization of leave credits",
        "Terminal Leave"
    ],
}


let noOfDays;

const SpmsApplication = props => {
    const token = Token();
    const dispatch = useDispatch();
    const [addReturn, setAddReturn] = useState(null);
    const [isAdding, setisAdding] = useState(false);
    const [selSpmsTypes, setSelSpmsTypes] = useState([]);
    const [state, setState] = useState({});

    const { logindata } = useSelector(state => state.login);
    const { spmsTypes } = useSelector(state => state.mySpms);

    const {
        fkType, 
        mfoPap,
        successIndicators,
        actualAccomplishments,
        ratingQ,
        ratingE,
        ratingT,
        remarks,
    } = state;

    useEffect(async () => {
        const response = await api.get(`spms/getSpmsTypes`, token);
        console.log(response);
        let data = await response.json();
        if (response.status === 200) {
            let _data = await _return(data);
            if (_data.status) {
                const _types = _data.apiRet.map((value) => {
                    return {
                        label: value.typeName,
                        value: value.count
                    }
                })
                setSelSpmsTypes(_types);
            } else {
                await _showToaster({ title: 'RETRIEVING OF SPMS TYPES', msg: "Something went wrong", bgColor: "#DE6D70" });
            }

        }
    }, []);

    const _showToaster = async (params) => {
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


    const _saveApplication = async () => {
        setAddReturn(null);
        setisAdding(true);

        const bodyData = {
            fkEmpNumber: logindata.username,
            fkType : fkType, 
            mfoPap : mfoPap,
            successIndicators : successIndicators,
            actualAccomplishments : actualAccomplishments,
            ratingQ : ratingQ,
            ratingE : ratingE,
            ratingT : ratingT,
            remarks : remarks,
        }

        const body = JSON.stringify(bodyData);

        const response = await api.post('spms/addSpms', body, token);
        let data = await response.json();
        if (response.status === 200) {
            let _data = await _return(data);
            const { message } = _data.apiRet
            if (_data.status) {

                await _showToaster({ title: 'APPLY SPMS', msg: message, bgColor: "#346494" });
                await setState({});
            } else {
                setisAdding(false);
                await setAddReturn(message);
                await _showToaster({ title: 'APPLY SPMS', msg: "Something went wrong", bgColor: "#DE6D70" });
            }
        } else {
            setisAdding(false);
            dispatch(reset({}));
        }
    }


    const _onChange = (e) => {

        console.log(e.target.name);
        console.log(e.target.value);
        setState(prevState => ({ ...prevState, [e.target.name]: e.target.value }));
    }

    const _changeType = (newValue) => {
        console.log("selected type", newValue);
        if (newValue === null) {
            return;
        }
        setState(prevState => ({ ...prevState, fkType: newValue.value }));

        console.log("state", state);
    }


    console.log(spmsTypes);
    console.log(selSpmsTypes);
    return (
        <>
            <CCard>
                <CCardHeader>
                    SPMS Application Form
                </CCardHeader>
                <CCardBody>
                    <CForm className="was-validated" >
                        {addReturn !== null ?
                            <CAlert color="danger" >
                                {_inputErrorMsgs(addReturn)}
                            </CAlert>
                            : undefined}
                        
                        <CRow>
                            <CCol lg="6" >
                                <CFormGroup>
                                    <CLabel htmlFor="fkType">SPMS Type</CLabel>
                                    <Select
                                        required
                                        className="basic-single"
                                        isMulti={false}
                                        name="fkType"
                                        defaultValue={null}
                                        options={selSpmsTypes}
                                        classNamePrefix="select"
                                        onChange={_changeType}
                                        isClearable={true}
                                    />
                                </CFormGroup>
                            </CCol>
                            <CCol lg="6" >
                                <CFormGroup>
                                    <CLabel htmlFor="mfoPap">MFO / PAP: </CLabel>
                                    <CInput
                                        type="text"
                                        id="mfoPap"
                                        placeholder="MFO / PAP"
                                        name="mfoPap"
                                        required
                                        value={mfoPap || ""}
                                        onChange={_onChange}
                                    />
                                    <CInvalidFeedback className="help-block">
                                        MFO/PAP is Required
                                    </CInvalidFeedback>
                                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                                </CFormGroup>
                            </CCol>
                        </CRow>
                        <CRow>
                            <CCol lg="6" >
                                <CFormGroup>
                                    <CLabel htmlFor="mfoPap">Success Indicators: </CLabel>
                                    <CTextarea
                                        type="text"
                                        id="successIndicators"
                                        placeholder="Success Indicator"
                                        name="successIndicators"
                                        required
                                        value={successIndicators || ""}
                                        onChange={_onChange}
                                    />
                                    <CInvalidFeedback className="help-block">
                                        Success Indicators  is Required
                                    </CInvalidFeedback>
                                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                                </CFormGroup>
                            </CCol>
                            <CCol lg="6" >
                                <CFormGroup>
                                    <CLabel htmlFor="actualAccomplishments">Actual Accomplishments: </CLabel>
                                    <CTextarea
                                        type="text"
                                        id="actualAccomplishments"
                                        placeholder="Actual Accomplishments"
                                        name="actualAccomplishments"
                                        required
                                        value={actualAccomplishments || ""}
                                        onChange={_onChange}
                                    />
                                    <CInvalidFeedback className="help-block">
                                        Actual Accomplishments  is Required
                                    </CInvalidFeedback>
                                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                                </CFormGroup>
                            </CCol>
                        </CRow>

                        <CRow>
                            <CCol lg="4" >
                                <CFormGroup>
                                    <CLabel htmlFor="ratingQ">Quality Rating: </CLabel>
                                    <CInput
                                        type="text"
                                        id="ratingQ"
                                        placeholder="Quality Rating"
                                        name="ratingQ"
                                        required
                                        value={ratingQ || ""}
                                        onChange={_onChange}
                                    />
                                    <CInvalidFeedback className="help-block">
                                        Q Rating is Required
                                    </CInvalidFeedback>
                                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                                </CFormGroup>
                            </CCol>
                            <CCol lg="4" >
                                <CFormGroup>
                                    <CLabel htmlFor="ratingE">Efficiency Rating: </CLabel>
                                    <CInput
                                        type="text"
                                        id="ratingE"
                                        placeholder="E Rating"
                                        name="ratingE"
                                        required
                                        value={ratingE || ""}
                                        onChange={_onChange}
                                    />
                                    <CInvalidFeedback className="help-block">
                                        E Rating is Required
                                    </CInvalidFeedback>
                                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                                </CFormGroup>
                            </CCol>
                            <CCol lg="4" >
                                <CFormGroup>
                                    <CLabel htmlFor="ratingT">Timeliness Rating: </CLabel>
                                    <CInput
                                        type="text"
                                        id="ratingT"
                                        placeholder="T Rating"
                                        name="ratingT"
                                        required
                                        value={ratingT || ""}
                                        onChange={_onChange}
                                    />
                                    <CInvalidFeedback className="help-block">
                                        T Rating is Required
                                    </CInvalidFeedback>
                                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                                </CFormGroup>
                            </CCol>
                        </CRow>

                        <CRow>

                            <CCol lg="12" >
                                <CFormGroup>
                                    <CLabel htmlFor="remarks">Remarks: </CLabel>
                                    <CTextarea id="remarks"
                                        required rows="4"
                                        className="form-control-warning"
                                        placeholder="Input remarks here..."
                                        value={remarks || ""}
                                        name="remarks"
                                        onChange={_onChange}
                                    />

                                    <CInvalidFeedback className="help-block">
                                        Reason  is Required
                                    </CInvalidFeedback>
                                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                                </CFormGroup>
                            </CCol>

                        </CRow>
                        <CButton color="dark"
                            // onClick={() => !isAdding ? _saveApplication() : null}
                            onClick={() => _saveApplication()}
                            className="IconWrapper">
                            <FontAwesomes
                                icon={'faSave'}
                                size={'1x'}
                                color={'#fff'} />
                            {isAdding ? "Saving..." : "Save Rating"}
                        </CButton>{' '}

                    </CForm>
                </CCardBody>
                <CCardFooter>
                </CCardFooter>
            </CCard>
        </>
    );
};


export default SpmsApplication;