import React, { useState } from 'react';
import {
    CCard,
    CCardBody,
    CCardHeader,
    CModalFooter,
    CCol,
    CRow,
    CButton,
    CInput
} from '@coreui/react';
import { FontAwesomes } from 'src/common';
import { format } from 'date-fns';
import { updateInfo, getEmployees } from '../logic/EmployeeSlice';
import { reset, assignState } from '../../../common/CommonSlice';
import { Token } from '../../../api/constants';
import { useDispatch, connect } from 'react-redux';

const Employee = (props) => {

    const dispatch = useDispatch();
    const { empData } = props
    const token = Token();

    console.log('empData',empData);

    const init = {
        firstname: empData['firstname'],
        lastname: empData['lastname'],
        middlename: empData['middlename'],
        email: empData['email'],
        birthdate: format(new Date(empData['birthdate']), 'yyyy-MM-dd'),
        address: empData['address'],
        sss: empData['sss'],
        pagibig: empData['pagibig'],
        tin: empData['tin'],
        philhealth: empData['philhealth']
    }

    const [state, setState] = useState(init)
    const [isEdit, setIsEdit] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const _updateInfo = async () => {
        setIsSaving(true);
        const body = {
            firstname: state.firstname,
            lastname: state.lastname,
            middlename: state.middlename,
            email: state.email,
            birthdate: state.birthdate,
            address: state.address,
            sss: state.sss,
            pagibig: state.pagibig,
            tin: state.tin,
            philhealth: state.philhealth,
            count: empData['employeeDetailCount']
        };

        let resp = await updateInfo({ token: token, body: body });
        console.log(resp);

        if (resp === true) {
            setIsSaving(false);
            setIsEdit(false);
            await _showToaster({ title: "UPDATING OF EMPLOYEE INFO", msg: "Update Successful.", bgColor: "#346494" });
            dispatch(getEmployees({ token: token }));
        } else if (resp === false) {
            await _showToaster({ title: "UPDATING OF EMPLOYEE INFO", msg: "Something went wrong.", bgColor: "#DE6D70" });
        } else {
            await _logout();
        }
    }
    const _logout = (param) => {
        dispatch(reset({}));
    }


    const _renderEditabledata = () => {
        const tds = Object.entries(state).map((val) => {
            return (
                <tr key={val[0].toUpperCase()}>
                    <td className="text-left" style={{ fontWeight: 'bold' }}>{val[0].toUpperCase()}</td>
                    <td>
                        {
                            isEdit
                                ?
                                <>
                                    <CInput
                                        className="form-control-warning"
                                        id={val[0]}
                                        required
                                        type={val[0] === "birthdate" ? "date" : "text"}
                                        placeholder={val[0]}
                                        value={state[val[0]]  || ""}
                                        name={val[0]}
                                        onChange={_onChange}
                                    />
                                </>
                                :
                                val[1]
                        }
                    </td>
                </tr>
            );
        });

        return tds;
    }

    const _toggleEdit = () => {
        setIsEdit(!isEdit);
    }

    const _onChange = (event) => {
        setState(prevState => ({ ...prevState, [event.target.name]: event.target.value }));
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
        <CRow>
            <CCol xs="12" lg="12">
                <CCard className={"card-top-border"} >
                    <CCardHeader style={{ fontWeight: 'bold' }}>
                        EMPLOYEE'S INFORMATION
                        <CButton
                            color={'info'}
                            size={'sm'}
                            className="m-2 float-right"
                            variant={'outline'}
                            onClick={_toggleEdit}
                        >
                            <FontAwesomes
                                icon={'faEdit'}
                                size={'sm'}
                            />
                        </CButton>

                    </CCardHeader>
                    <CCardBody>
                        <table className="table table-hover mb-0 d-none d-sm-table">
                            <tbody className="thead-light">
                                {_renderEditabledata()}
                                <tr>
                                    <td className="text-left" style={{ fontWeight: 'bold' }}>Employee #</td>
                                    <td>{empData['empNumber']}</td>
                                </tr>
                                <tr>
                                    <td className="text-left" style={{ fontWeight: 'bold' }}>Department</td>
                                    <td>{empData['departmentName']}</td>
                                </tr>
                                <tr>
                                    <td className="text-left" style={{ fontWeight: 'bold' }}>Role</td>
                                    <td>{empData['roleName']}</td>
                                </tr>
                            </tbody>
                        </table>
                    </CCardBody>
                    <CModalFooter>
                        {isEdit &&
                            <CButton color="dark"
                                onClick={() => _updateInfo()}
                                // onClick={() => !isSaving ? _updateInfo() : null}
                                className="IconWrapper">
                                <FontAwesomes
                                    icon={'faSave'}
                                    size={'1x'}
                                    color={'#fff'} />
                                {isSaving ? "Saving..." : "Update"}
                            </CButton>
                        }

                    </CModalFooter>
                </CCard>
            </CCol>
        </CRow>
    );
};



export default Employee;