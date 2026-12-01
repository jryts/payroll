import React, { useEffect } from 'react';
import {
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CRow
} from '@coreui/react';
import { useDispatch, useSelector } from 'react-redux';
import MonetizedLeaveDetails from '../comps/MonetizedLeaveDetails';
import { getMonetizedLeaves, ADD_STATE} from '../logic/LeaveSlice';


const fields = ['period', 'particulars','VL Earned', 'VL Used', 'VL Balance', 'SL Earned', 'SL Used', 'SL Balance', 'description']
const Monetization = (props) => {
    const dispatch = useDispatch();

    const { monetizedLeaves } = useSelector(state => state.leave);

    const _changeClassification = (newValue) => {
        if (newValue === null) {
            return;
        }
        let newMonetizedLeaves = monetizedLeaves.filter(
            leave=> {
                let m = leave.period;
                return (m.toString() === newValue.value || m.toString() === newValue.value);
            });  
        dispatch(ADD_STATE({ slicekey: monetizedLeaves , value: newMonetizedLeaves})); 
    }

    //console.log('returned monetizedLeaves',monetizedLeaves);
    return (
        <CRow>
            <CCol xs="12" lg="12">
                <CCard>
                    <CCardBody>
                        <MonetizedLeaveDetails
                            fields={fields}
                            monetizedLeaves={monetizedLeaves}
                            changeClassification={_changeClassification}
                        />
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>
    );
};



export default Monetization;