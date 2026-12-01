import React, { useEffect } from 'react';
import {
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CRow
} from '@coreui/react';
import { Token } from 'src/api/constants';
import { useDispatch, useSelector } from 'react-redux';
import Spms from '../comps/Spms';
import { getMySpms, getSpms } from '../logic/MySpmsSlice';

const fields = ['Name', 'Type', 'MFO/PAP', 'Success Indicators', 'Actual Accomplishments', 'Q', 'E', 'T', 'Ave', 'Remarks','Final Rating', 'Final Adjectival Rating', 'Applied Date', 'Status', 'Action']


const SpmsList = (props) => {
    const token = Token()
    const dispatch = useDispatch();
    const { logindata } = useSelector(state => state.login);
    const { mySpmsLists } = useSelector(state => state.mySpms);

    useEffect(() => {
        console.log('useEffect');
        getLists();
    }, []);

    const getLists = () => {
        const empNumber = logindata.departmentName === "HRD"? "": logindata.username;
        const body = JSON.stringify({ fkEmpNumber: empNumber, role: logindata.roleName })
        dispatch(getSpms({ token: token, body: body }))
    }


    return (
        <CRow>
            <CCol xs="12" lg="12">
                <CCard>
                    <CCardHeader>
                        Lists of my Spms
                    </CCardHeader>
                    <CCardBody>
                        <Spms fields={fields} 
                            mySpmsLists={mySpmsLists} 
                            getLists={getLists} />
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>
    );
};


export default SpmsList;