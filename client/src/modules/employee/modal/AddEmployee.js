import React, { useState, useEffect } from 'react'
import { CModalFooter, CValidFeedback, CInvalidFeedback, CButton, CForm, CInput, CAlert, CFormGroup, CLabel, CCol, CButtonGroup, CRow } from '@coreui/react'
import { useDispatch, useSelector } from 'react-redux';
import { api } from '../../../api';
import { _inputErrorMsgs, _return } from '../../../api/helpers';
import { Token } from '../../../api/constants';
import { reset } from "../../login/logic/LoginSlice";
import { assignState, resetToaster } from '../../../common/CommonSlice';
import { getEmployees } from '../logic/EmployeeSlice';
import { FontAwesomes } from '../../../common';
import Select from 'react-select';
import { format } from 'date-fns'



const AddEmployee = (props) => {
    const token = Token();
    const dispatch = useDispatch();
    const { classOption } = props;
    const { employeesTypes, departments, roles } = useSelector(state => state.employee);


    const [addReturn, setAddReturn] = useState(null);
    const [isAdding, setisAdding] = useState(false);
    const [depts, setDepts] = useState([]);
    const [types, setTypes] = useState([]);
    const [newRoles, setNewRoles] = useState([]);
    const [state, setState] = useState({
        tin: "",
        pagibig: "",
        philhealth: "",
        sss: "",
        birthdate: format(new Date(2014, 1, 11), 'yyyy-MM-dd')
    });

    const {
        firstname,
        lastname,
        address,
        fkRole,
        fkEmpType,
        birthdate,
        tin,
        pagibig,
        philhealth,
        sss,
        middlename,
        email,
    } = state

    useEffect(() => {
        const _deptOptions = departments.map((value) => {
            return {
                label: value.departmentName,
                value: value.count
            }
        })
        const _types = employeesTypes.map((value) => {
            return {
                label: value.type,
                value: value.count
            }
        })
        setDepts(_deptOptions);
        setTypes(_types);
    }, [])


    const _saveEmployee = async () => {
        setAddReturn(null);
        setisAdding(true);
        const body = JSON.stringify({
            firstname: firstname,
            lastname: lastname,
            address: address,
            fkRole: fkRole,
            birthdate: birthdate,
            fkEmpType: fkEmpType,
            tin: tin,
            pagibig: pagibig,
            philhealth: philhealth,
            sss: sss,
            middlename: middlename,
            email: email,
        });

        const response = await api.post('employees/create', body, token);
        let data = await response.json();


        console.log('data', data);

        if (response.status === 200) {
            let _data = await _return(data);
            if (_data.status) {
                dispatch(getEmployees({ token: token }));
                await _showToaster({ title: 'ADDING OF EMPLOYEE', msg: _data.msg, bgColor: "#346494" });
                await clearFields();
            } else {
                await setAddReturn(_data.msg);
                await _showToaster({ title: 'ADDING OF EMPLOYEE', msg: "Something went wrong", bgColor: "#DE6D70" });
            }
        } else if (response.status === 400) {
            await setAddReturn(data.errors);
            await _showToaster({ title: 'ADDING OF EMPLOYEE', msg: "Something went wrong", bgColor: "#DE6D70" });
        } else {
            dispatch(reset({}));
        }

    }

    const _onChange = (e) => {
        setState(prevState => ({ ...prevState, [e.target.name]: e.target.value }));
    }

    const _changeDepts = (newValue) => {
        if (newValue === null) {
            return;
        }
        setNewRoles([])
        const initRole = roles.filter((value) => value.fkDepartment == newValue.value);
        const populateRole = initRole.map((value) => {
            return {
                label: value.roleName,
                value: value.count
            }
        })
        setNewRoles(populateRole);
    }

    const _changeRole = (newValue) => {
        if (newValue === null) {
            return;
        }
        setState(prevState => ({ ...prevState, fkRole: newValue.value }));
    }

    const _changeType = (newValue) => {
        if (newValue === null) {
            return;
        }
        setState(prevState => ({ ...prevState, fkEmpType: newValue.value }));
    }


    const _showToaster = async (params) => {
        await setisAdding(false);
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

    const clearFields = () => {
        setState({});

    }



    return (
        <>
            <CForm className="was-validated" >
                {addReturn !== null ?
                    <CAlert color="danger" >
                        {_inputErrorMsgs(addReturn)}
                    </CAlert>
                    : undefined}

                <CFormGroup>
                    <CLabel htmlFor="address">Empoyee Type</CLabel>
                    <Select
                        className="basic-single"
                        isMulti={false}
                        name="fkRole"
                        defaultValue={null}
                        options={types}
                        classNamePrefix="select"
                        onChange={_changeType}
                        isClearable={true}
                    />
                </CFormGroup>

                <CRow>

                    <CCol lg="6" >
                        <CFormGroup>
                            <CLabel htmlFor="firstname">Firstname</CLabel>
                            <CInput
                                className="form-control-warning"
                                id="firstname"
                                required
                                type="text"
                                placeholder="Firtsname"
                                value={firstname || ""}
                                name="firstname"
                                onChange={_onChange}
                            />
                            <CInvalidFeedback className="help-block">
                                Firstname is Required
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>
                        </CFormGroup>
                        <CFormGroup>
                            <CLabel htmlFor="lastname">Lastname</CLabel>
                            <CInput
                                className="form-control-warning"
                                id="lastname"
                                required
                                type="text"
                                placeholder="Lastname"
                                value={lastname || ""}
                                name="lastname"
                                onChange={_onChange} />
                            <CInvalidFeedback className="help-block">
                                Lastname is Required
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>
                        </CFormGroup>
                        <CFormGroup>
                            <CLabel htmlFor="email">Email</CLabel>
                            <CInput
                                className="form-control-warning"
                                id="email"
                                required
                                type="email"
                                placeholder="email"
                                value={email || ""}
                                name="email"
                                onChange={_onChange} />
                            <CInvalidFeedback className="help-block">
                                email is Required
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>
                        </CFormGroup>
                        <CFormGroup>
                            <CLabel htmlFor="address">Address</CLabel>
                            <CInput
                                className="form-control-warning"
                                id="address"
                                required
                                type="text"
                                placeholder="Address"
                                value={address || ""}
                                name="address"
                                onChange={_onChange}
                            />
                            <CInvalidFeedback className="help-block">
                                Address is Required
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>
                        </CFormGroup>
                        <CFormGroup>
                            <CLabel htmlFor="tin">Tin #</CLabel>
                            <CInput
                                className="form-control-warning"
                                id="tin"

                                type="text"
                                placeholder="Tin #"
                                value={tin || ""}
                                name="tin"
                                onChange={_onChange}
                            />
                            <CInvalidFeedback className="help-block">
                                birthdate  is Optional
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>

                        </CFormGroup>
                        <CFormGroup>
                            <CLabel htmlFor="pagibig">Pagibig #</CLabel>
                            <CInput
                                className="form-control-warning"
                                id="pagibig"

                                type="text"
                                placeholder="Pagibig #"
                                value={pagibig || ""}
                                name="pagibig"
                                onChange={_onChange}
                            />
                            <CInvalidFeedback className="help-block">
                                birthdate  is Optional
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>

                        </CFormGroup>

                        <CFormGroup>
                            <CLabel htmlFor="address">Department</CLabel>
                            <Select
                                className="basic-single"
                                isMulti={false}
                                name="depts"
                                defaultValue={null}
                                options={depts}
                                classNamePrefix="select"
                                onChange={_changeDepts}
                                isClearable={true}
                            />
                        </CFormGroup>
                    </CCol>

                    <CCol lg="6" >
                        <CFormGroup>
                            <CLabel htmlFor="middlename">Middlename</CLabel>
                            <CInput
                                className="form-control-warning"
                                id="middlename"
                                required
                                type="text"
                                placeholder="middlename"
                                value={middlename || ""}
                                name="middlename"
                                onChange={_onChange} />
                            <CInvalidFeedback className="help-block">
                                Middlename is Required
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>
                        </CFormGroup>
                        <CFormGroup>
                            <CLabel htmlFor="birthdate">Birthdate </CLabel>
                            <CInput
                                type="date"
                                id="birthdate"
                                placeholder="Birthdate"
                                name="birthdate"
                                value={birthdate || ""}
                                onChange={_onChange}
                            />
                            <CInvalidFeedback className="help-block">
                                birthdate  is Required
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>
                        </CFormGroup>
                        <CFormGroup>
                            <CLabel htmlFor="philhealth">Philhealth #</CLabel>
                            <CInput
                                className="form-control-warning"
                                id="philhealth"
                                type="text"
                                placeholder="Philhealth #"
                                value={philhealth || ""}
                                name="philhealth"
                                onChange={_onChange}
                            />
                            <CInvalidFeedback className="help-block">
                                birthdate  is Optional
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>
                        </CFormGroup>

                        <CFormGroup>
                            <CLabel htmlFor="philhealth">SSS #</CLabel>
                            <CInput
                                className="form-control-warning"
                                id="sss"
                                type="text"
                                placeholder="SSS #"
                                value={sss || ""}
                                name="sss"
                                onChange={_onChange}
                            />
                            <CInvalidFeedback className="help-block">
                                birthdate  is Optional
                            </CInvalidFeedback>
                            <CValidFeedback className="help-block">Input provided</CValidFeedback>
                        </CFormGroup>


                        {newRoles.length > 0 &&
                            <CFormGroup>
                                <CLabel htmlFor="address">Role</CLabel>
                                <Select
                                    className="basic-single"
                                    isMulti={false}
                                    name="fkRole"
                                    defaultValue={null}
                                    options={newRoles}
                                    classNamePrefix="select"
                                    onChange={_changeRole}
                                    isClearable={true}
                                />
                            </CFormGroup>
                        }
                    </CCol>

                </CRow>

            </CForm>
            <CModalFooter>
                <CButton color="dark"
                    onClick={() => _saveEmployee()}
                    // onClick={() => !isAdding ? _saveEmployee() : null}
                    className="IconWrapper">
                    <FontAwesomes
                        icon={'faSave'}
                        size={'1x'}
                        color={'#fff'} />
                    {isAdding ? "Saving..." : "Save"}
                </CButton>{' '}
            </CModalFooter>
        </>
    )
}

export default AddEmployee