import React,{ useState } from 'react';
import { useDispatch } from 'react-redux';
import { CModalFooter, CValidFeedback, 
    CInvalidFeedback, CButton, CForm, CInput, CAlert, CFormGroup, 
    CLabel, CCol, CRow } from '@coreui/react';
import { _inputErrorMsgs, _return } from '../../../api/helpers';
import { api } from '../../../api';
import { Token } from '../../../api/constants';
import { assignState } from '../../../common/CommonSlice';
import { FontAwesomes } from '../../../common';

const MonetizePlantillas = (props) => {
    const token = Token();
    const dispatch = useDispatch();
    const [state, setState] = useState({});
    const [addReturn, setAddReturn] = useState(null);
    
    const { empNumber } = props;

    const { earned } = state;
    const _onChange = (e) => {
        setState(prevState => ({ ...prevState, [e.target.name]: e.target.value }));
    }

    const _generateMonthlyLeaves = async () => {
        setAddReturn(null);
        const bodyData = {
            earned: earned,
            fkEmpNumber:empNumber,
        }
        
        const body = JSON.stringify(bodyData);

        console.log('generate monthly leaves request', body);
        const response = await api.post('leaves/generateLeaveMonthly', body, token);
        console.log('generate monthly leaves response', response);
        if (response.status === 200) {
            let data = await response.json();
            let _data = await _return(data);
            console.log("response",_data);
            if (_data.status) {
                await _showToaster({ title: 'PLANTILLA LEAVE MONETIZATION', msg: _data.msg, bgColor: "#346494" });
                
            } else {
                await setAddReturn(_data.msg);
                await _showToaster({ title: 'PLANTILLA LEAVE MONETIZATION', msg: "Something went wrong", bgColor: "#DE6D70" });
                
            }
    
        } else {
            await setAddReturn(response.errors);
            await _showToaster({ title: 'PLANTILLA LEAVE MONETIZATION', msg: "Something went wrong", bgColor: "#DE6D70" });
        }
    }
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
    return (
        <>
            <CForm className="was-validated" >
                {addReturn !== null ?
                    <CAlert color="danger" >
                        {_inputErrorMsgs(addReturn)}
                    </CAlert>
                    : undefined}
                <CRow>
                    <CCol lg="6">
                        <CFormGroup>
                            <CLabel htmlFor="earned">Monthly leave earned :</CLabel>
                            <CInput
                                className="form-control-warning"
                                id="earned"
                                required
                                type="text"
                                placeholder="earned"
                                value={earned || ""}
                                name="earned"
                                onChange={_onChange} />
                            <CInvalidFeedback className="help-block">
                                Leave earned is Required
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>
                        </CFormGroup>

                    </CCol>
                </CRow>    

            </CForm>    
            <CModalFooter>
                <CButton color="dark"
                    onClick={() => _generateMonthlyLeaves()}
                    // onClick={() => !isAdding ? _saveEmployee() : null}
                    className="IconWrapper">
                    <FontAwesomes
                        icon={'faSave'}
                        size={'1x'}
                        color={'#fff'} />
                    {"Generate"}
                </CButton>{' '}
            </CModalFooter>
        </>
    );
}

export default MonetizePlantillas;
