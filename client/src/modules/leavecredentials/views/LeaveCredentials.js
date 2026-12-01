import React, { useEffect, useState } from 'react';
import {
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CRow
} from '@coreui/react';
import Leaves from '../comps/Leaves';
import { Token } from 'src/api/constants';
import { _return } from "../../../api/helpers";
import { api } from '../../../api';
import { getLeaves, getLeavesByEmpType } from '../logic/LeaveSlice';
import { getEmployeeTypes } from '../../employee/logic/EmployeeSlice';
import { useDispatch, useSelector } from 'react-redux';


const fields = ['empNumber', 'firstname', 'lastname', 'VL Balance', 'SL Balance', 'FL Balance', 'Priv Balance', 'Action']

const LeaveCredentials = props => {
    const dispatch = useDispatch();
    const token = Token();    
    
    const [classOption, setClassOption] = useState('');
    const { leaves } = useSelector(state => state.leave);
    const { employeesTypes } = useSelector(state => state.employee);

    useEffect(() => {
        dispatch(getLeaves({ token: token }));
        //dispatch(getLeavesByStatus({ token: token }));
        dispatch(getEmployeeTypes({ token: token }));
        
        //dispatch(generateMonthlyLeaves({ token: token }));
        //generate monthly leaves every end of the month
        _generateMonthlyLeaves();

    }, []);

    const _generateMonthlyLeaves = async (fkEmpNumber = "") => {
        const earned = 1.25; //common earnings for regular and temporary regular employees

        const bodyData = {
            earned: earned,
            fkEmpNumber:fkEmpNumber,
        }
        
        const body = JSON.stringify(bodyData);
        //console.log('generate monthly leaves request', body);
        const response = await api.post('leaves/generateLeaveMonthly', body, token);
        if (response.status === 200) {
            let data = await response.json();
            let _data = await _return(data);
            console.log("response",_data);
            if (_data.status) {
                return true;
            } else {
                return false;
            }
    
        } else {
            return 401;
        }
    }
    
    const _changeClassification = (newValue,type) => {
        if (newValue === null) {
            return;
        }
        setClassOption(newValue.value);
        dispatch(getLeavesByEmpType({// or By type
            token: token, body: JSON.stringify({
                status: type,
                fkEmpType: newValue.value,
            })
        }));

    }
    //console.log('login user', loginUser);
    return (
        <CRow>
            <CCol xs="12" lg="12">
                <CCard>
                    <CCardHeader>
                        Lists of LeaveCredentials
                    </CCardHeader>
                    <CCardBody>
                        <Leaves
                            changeClassification={_changeClassification}
                            fields={fields}
                            leaves={leaves}
                            options={employeesTypes.map((value) => {
                                return {
                                    label: value.type,
                                    value: value.count
                                }
                            })}
                            classOption={classOption}
                        />
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>
    );
};

export default LeaveCredentials;