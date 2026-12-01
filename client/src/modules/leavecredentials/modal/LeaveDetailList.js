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
import { useDispatch, useSelector } from 'react-redux';
import LeaveDetails from '../comps/LeaveDetails';
import { ADD_STATE } from '../logic/LeaveSlice';

const fields = ['type', 'DateFrom','DateTo', 'reason', 'AppliedDate', 'reviewedBy', 'ReviewedDate', 'Status']
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  

const LeaveDetailList = props => {
    const dispatch = useDispatch();
 
    const { leaveDetails } = useSelector(state => state.leave);
    const [options, setOptions] = useState([]);
    let count =1;

    useEffect(() => {
        setOptions(months.map((value) => {
            return {
                label: value,
                value: count++
            }
        }));
        
    }, []);

    let d = new Date();
    let monthName=months[d.getMonth()+1]; //current month

    const _changeClassification = (newValue) => {
        if (newValue === null) {
            return;
        }
        let newLeaveDetails = leaveDetails.filter(
            leave=> {
                let m = new Date(leave.dateFrom).getMonth();
                return (m.toString() === newValue.value || m.toString() === newValue.value);
            });  
        dispatch(ADD_STATE({ slicekey: leaveDetails, value: newLeaveDetails})); 
    }

    console.log(leaveDetails);
    return (
        <CRow>
            <CCol xs="12" lg="12">
                <CCard>
                    <CCardBody>
                        <LeaveDetails
                            changeClassification={_changeClassification}
                            fields={fields}
                            leaveDetails={leaveDetails}
                            monthName ={monthName}
                            options={options}
                        />
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>
    );

}

export default LeaveDetailList;