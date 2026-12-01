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
import LeaveLists from '../comps/LeaveLists';
import { ADD_STATE, getapplications } from '../logic/LeaveApplicationSlice';

const fields = ['lastname', 'firstname','Date Applied', 'type', 'noOfDays', 'From', 'To', 'Status', 'reviewedBy', 'Action']

const LeaveApplications = (props) => {
    const token = Token()
    const dispatch = useDispatch();
    const { logindata } = useSelector(state => state.login);
    const { applicationLists } = useSelector(state => state.leaveApplication);

    const reviewedBy = `${logindata.firstname} ${logindata.lastname}`
    //const [filteredList, setFilteredList] = useState(applicationLists);

    //console.log('applicationLists', applicationLists);


    useEffect(() => {
        getLists()
    }, [])

    const getLists = () => {
        // if(logindata.roleName === "President"){
        //     console.log('applicationLists', applicationLists);
        //     let filteredList = applicationLists;
        //     if(applicationLists.length > 0)
        //         filteredList = applicationLists.filter(a => a.status !== "1") ;
            
        //     console.log('filteredList', filteredList);    
        //     dispatch(ADD_STATE(
        //         { 
        //             slicekey: 'applicationLists', 
        //             value: filteredList
        //         }));
        // } else{
            dispatch(getapplications({ token: token, isPresident: logindata.roleName === "President" }));

        //}
    }

    return (
        <CRow>
            <CCol xs="12" lg="12">
                <CCard>
                    <CCardHeader>
                        Leave Applications
                    </CCardHeader>
                    <CCardBody>
                        <LeaveLists reviewedBy={reviewedBy} fields={fields} leaveApplications={applicationLists} getLists={getLists} />
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>
    );
};



export default LeaveApplications;