import React, { useEffect, useState } from 'react';
import {
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CRow
} from '@coreui/react';
import { Token } from 'src/api/constants';
import { useDispatch, useSelector } from 'react-redux';
import Leaves from '../comps/Leaves';
import { getMyleaves } from '../logic/MyleaveSlice';

const fields = ['Date Applied', 'type', 'noOfDays', 'From', 'To', 'Status', 'reviewedBy', 'Action']


const LeaveList = (props) => {
    const token = Token()
    const dispatch = useDispatch();
    const { myleaveLists } = useSelector(state => state.myleave)
    const { logindata } = useSelector(state => state.login);

    console.log("myleaveLists", myleaveLists);
    useEffect(() => {
        getLists()
    }, [])

    const getLists = () => {
        const body = JSON.stringify({ fkEmpNumber: logindata.username })
        dispatch(getMyleaves({ token: token, body: body }))
    }


    return (
        <CRow>
            <CCol xs="12" lg="12">
                <CCard>
                    <CCardHeader>
                        Lists of my Leaves
                    </CCardHeader>
                    <CCardBody>
                        <Leaves fields={fields} myleaveLists={myleaveLists} getLists={getLists} />
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>
    );
};


export default LeaveList;