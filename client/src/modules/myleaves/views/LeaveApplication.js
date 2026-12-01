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




const leaveDetailsOptions = {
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

const LeaveApplication = props => {
    const token = Token();
    const dispatch = useDispatch();
    const [addReturn, setAddReturn] = useState(null);
    const [isAdding, setisAdding] = useState(false);
    const [leaveTypes, setLeaveTypes] = useState([]);
    const [state, setState] = useState({
        dateFrom: new Date(),
        dateTo: new Date()
    });

    const { logindata } = useSelector(state => state.login);


    const {
        reason,
        dateFrom,
        dateTo,
        fkLeaveType,
        leaveDetails,
        commutation,
        description
    } = state

    useEffect(async () => {
        const response = await api.get('myleave/getLeaveTypes', token);
        console.log(response);
        let data = await response.json();
        if (response.status === 200) {
            let _data = await _return(data);
            if (_data.status) {
                const _types = _data.apiRet.map((value) => {
                    return {
                        label: value.type,
                        value: value.count
                    }
                })
                setLeaveTypes(_types);
            } else {
                await _showToaster({ title: 'RETRIEVING OF LEAVE TYPES', msg: "Something went wrong", bgColor: "#DE6D70" });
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
            reason: reason,
            dateFrom: dateFrom,
            dateTo: dateTo,
            fkLeaveType: fkLeaveType,
            fkEmpNumber: logindata.username,
            commutation: commutation,
            description: fkLeaveType === 2 ||
                fkLeaveType === 8 ||
                fkLeaveType === 10 ||
                fkLeaveType === 11 ||
                fkLeaveType === 12
                ? description : null,
            noOfDays: JSON.stringify({
                numberDays: noOfDays
            })
        }

        const body = JSON.stringify(bodyData);

        const response = await api.post('myleave/applyLeave', body, token);
        let data = await response.json();
        if (response.status === 200) {
            let _data = await _return(data);
            const { message } = _data.apiRet
            if (_data.status) {

                await _showToaster({ title: 'APPLY LEAVE', msg: message, bgColor: "#346494" });
                await setState({});
            } else {
                await setAddReturn(message);
                await _showToaster({ title: 'APPLY LEAVE', msg: "Something went wrong", bgColor: "#DE6D70" });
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
        if (newValue === null) {
            return;
        }
        setState(prevState => ({ ...prevState, fkLeaveType: newValue.value }));
    }

    const _chooseType = (_type) => {
        setState(prevState => ({ ...prevState, leaveDetails: _type }));
    }

    const _chooseCommutation = (val) => {
        setState(prevState => ({ ...prevState, commutation: val }));
    }



    const renderDetails = (_fkLeaveType) => {
        if (_fkLeaveType === 11) {//Spcecial Illness

            console.log('_fkLeaveType', _fkLeaveType);
            return (
                <CCol lg="12" >
                    <CFormGroup>
                        <CLabel htmlFor="reason">To: </CLabel>
                        <CTextarea id="reason"
                            required rows="4"
                            className="form-control-warning"
                            placeholder="Input leave details here..."
                            value={leaveDetails}
                            name="leaveDetails"
                            onChange={_onChange}
                        />

                        <CInvalidFeedback className="help-block">
                            Reason  is Required
                        </CInvalidFeedback>
                        <CValidFeedback className="help-block">Input provided</CValidFeedback>
                    </CFormGroup>
                </CCol>
            )
        } else {
            if (leaveDetailsOptions[_fkLeaveType] === undefined) {
                return;
            }

            return (
                <CCol lg="12" >
                    <CFormGroup>
                        <CLabel htmlFor="reason">Please Specify: </CLabel>
                        <CSelect custom
                            size="sm"
                            name="leaveDetails"
                            id="SelectLm"
                            required
                            onChange={(e) => _chooseType(e.target.value)}
                        >
                            {leaveDetailsOptions[_fkLeaveType]?.map((val) => {
                                return (
                                    <option value={val} key={val}>{val}</option>
                                );
                            })}
                        </CSelect>
                    </CFormGroup>
                </CCol>
            );
        }
    }

    noOfDays = calcBusinessDays(dateFrom, dateTo);


    console.log(noOfDays);

    return (
        <>
            <CCard>
                <CCardHeader>
                    Leave Application Form
                </CCardHeader>
                <CCardBody>
                    <CForm className="was-validated" >
                        {addReturn !== null ?
                            <CAlert color="danger" >
                                {_inputErrorMsgs(addReturn)}
                            </CAlert>
                            : undefined}

                        <CFormGroup>
                            <CLabel htmlFor="address">Leave Type</CLabel>
                            <Select
                                required
                                className="basic-single"
                                isMulti={false}
                                name="fkRole"
                                defaultValue={null}
                                options={leaveTypes}
                                classNamePrefix="select"
                                onChange={_changeType}
                                isClearable={true}
                            />
                        </CFormGroup>
                        <>
                            {renderDetails(fkLeaveType)}
                        </>

                        <CRow>
                            <CCol lg="6" >
                                <CFormGroup>
                                    <CLabel htmlFor="from">From: </CLabel>
                                    <CInput
                                        type="date"
                                        id="from"
                                        placeholder="From:"
                                        name="dateFrom"
                                        required
                                        value={dateFrom || ""}
                                        onChange={_onChange}
                                    />
                                    <CInvalidFeedback className="help-block">
                                        From  is Required
                                    </CInvalidFeedback>
                                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                                </CFormGroup>
                            </CCol>

                            <CCol lg="6" >
                                <CFormGroup>
                                    <CLabel htmlFor="to">To: </CLabel>
                                    <CInput
                                        type="date"
                                        id="to"
                                        placeholder="To:"
                                        name="dateTo"
                                        required
                                        value={dateTo || ""}
                                        onChange={_onChange}
                                    />
                                    <CInvalidFeedback className="help-block">
                                        To  is Required
                                    </CInvalidFeedback>
                                    <CValidFeedback className="help-block">Input provided</CValidFeedback>
                                </CFormGroup>
                            </CCol>
                        </CRow>
                        <CRow>
                            <CCol lg="6" >
                                <CFormGroup>
                                    <CLabel htmlFor="reason">Commutation: </CLabel>
                                    <CSelect custom
                                        size="sm"
                                        name="commutation"
                                        id="SelectLm2"
                                        required
                                        onChange={(e) => _chooseCommutation(e.target.value)}
                                    >
                                        <option value="" >Select Commutation</option>
                                        <option value="Not Requested" >Not Requested</option>
                                        <option value="Requested" >Requested</option>
                                    </CSelect>
                                </CFormGroup>
                            </CCol>

                            <CCol lg="6" >
                                <CFormGroup>
                                    <CLabel htmlFor="noOfDays">Number of days: </CLabel>
                                    <CInput
                                        type="text"
                                        id="noOfDays"
                                        placeholder="Number of days"
                                        name="noOfDays"
                                        required
                                        readOnly
                                        value={
                                            typeof noOfDays === 'object' && noOfDays !== null
                                                ? noOfDays.month1.noOfDays + noOfDays.month2.noOfDays
                                                : noOfDays
                                        }
                                        onChange={_onChange}
                                    />
                                </CFormGroup>
                            </CCol>
                        </CRow>

                        <CRow>

                            <CCol lg="12" >
                                <CFormGroup>
                                    <CLabel htmlFor="reason">Please specify reason here: </CLabel>
                                    <CTextarea id="reason"
                                        required rows="4"
                                        className="form-control-warning"
                                        placeholder="Input reason here..."
                                        value={reason}
                                        name="reason"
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
                            {isAdding ? "Saving..." : "Save Application"}
                        </CButton>{' '}

                    </CForm>
                </CCardBody>
                <CCardFooter>
                </CCardFooter>
            </CCard>
        </>
    );
};


export default LeaveApplication;