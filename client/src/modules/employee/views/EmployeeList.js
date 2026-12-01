import React, { useEffect, useState } from 'react';
import {
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CRow
} from '@coreui/react';
import Employees from '../comps/Employees';
import { Token } from 'src/api/constants';
import { getEmployees, getRoles, getDepartments, getEmployeeTypes, getEmpByStatus } from '../logic/EmployeeSlice';
import { useDispatch, useSelector } from 'react-redux';


const fields = ['Image', 'name', 'empNumber', 'email', 'departmentName', 'roleName', 'Status', 'Action']


const EmployeeList = (props) => {
    const dispatch = useDispatch();
    const token = Token();

    const [classOption, setClassOption] = useState('');
    const { employeesTypes, departments, employees, roles } = useSelector(state => state.employee);

    useEffect(() => {
        dispatch(getEmployees({ token: token }));
        dispatch(getRoles({ token: token }));
        dispatch(getDepartments({ token: token }));
        dispatch(getEmployeeTypes({ token: token }));
    }, []);


    const _changeClassification = (type, status) => {
        if (type === null) {
            return;
        }
        setClassOption(type.value);
        const body =  JSON.stringify({
            status: status,
            fkEmpType: type.value,
        });
        //console.log("body", body);
        dispatch(getEmpByStatus({token: token, body: body }));
    }


    return (
        <CRow>
            <CCol xs="12" lg="12">
                <CCard>
                    <CCardHeader>
                        Lists of Employees
                    </CCardHeader>
                    <CCardBody>
                        <Employees
                            changeClassification={_changeClassification}
                            fields={fields}
                            employees={employees}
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



export default EmployeeList;