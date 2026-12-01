import React, { useEffect, useState } from 'react';
import { CDataTable, CRow, CCol, CLabel, CFormGroup } from '@coreui/react';
import { Token, DEFAULT_IMAGE_URI } from '../../../api/constants';
import { Badges, ButtonGroup, Alertwarning2 } from '../../../common';
import { assignState, reset, resetToaster, ADD_STATE } from '../../../common/CommonSlice';
import { updateStatus, getUser, getEmployees, getEmpByStatus } from '../logic/EmployeeSlice';
import { useDispatch, connect } from 'react-redux';
import { _decodeData, getBadge } from '../../../api/helpers';
import Select from 'react-select';
import AddEmployee from '../modal/AddEmployee';
import Employee from '../modal/Employee';
import { server } from 'src/api/local-environment';


const Employees = (props) => {
    const { options, fields, changeClassification, employees, classOption } = props
    const [selected, setSelected] = useState('Active');

    const dispatch = useDispatch();
    const token = Token();

    const _selecButton = (type) => {
        if (type === "Add") {
            _showAddModal(true);
        }
        setSelected(type);
        if (type !== "Add") {
            const body = JSON.stringify({
                status: type,
                fkEmpType: classOption,
            });

            dispatch(getEmpByStatus({ token: token, body: body }));
        }
        console.log('selected button', type);
    }

    const _showAddModal = async (bool) => {
        const data = {
            modalTitle: `Adding of Employee`,
            content: <AddEmployee
                setSelected={setSelected}
                classOption={classOption}
            />,
            size: 'xl',
            modal: bool,
            setModal: async () => { await dispatch(reset({})) }
        }
        await dispatch(assignState({ slicekey: 'Modal', value: data }));
    }

    const _showViewModal = async (empData) => {
        const data = {
            modalTitle: 'Employee\'s Information',
            content: <Employee
                empData={empData}
            />,
            size: 'lg',
            modal: true,
            setModal: function () { dispatch(reset({})) }
        }
        await dispatch(assignState({ slicekey: 'Modal', value: data }));
    }

    const _updateStatus = async (count, status) => {
        let resp = await updateStatus({ token: token, count: count, status: status });
        console.log(resp);

        if (resp === true) {
            await _showToaster({ title: "UPDATING OF EMPLOYEE STATUS", msg: "Update Successfull.", bgColor: "#346494" });
            dispatch(getEmpByStatus({ token: token, body: JSON.stringify({ status: selected, fkEmpType: classOption }) }));
        } else if (resp === false) {
            await _showToaster({ title: "UPDATING OF EMPLOYEE STATUS", msg: "Something went wrong.", bgColor: "#DE6D70" });
        } else {
            await _logout();
        }
    }

    const _logout = (param) => {
        dispatch(reset({}));
    }

    const _handleDelete = (Count, Status) => {
        Alertwarning2({
            callback: () => _updateStatus(Count, Status),
            title: 'Remove Employee?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            confirmButtonText: 'Yes, proceed!',
            showCancelButton: "No, cancel!"
        });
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

    const _changeClassification = (newvalue, selected) => {
        changeClassification(newvalue, selected);
        console.log('employees',employees);
    }



    return (
        <>
            <CRow>
                <CCol lg="6">
                    <CFormGroup row>
                        <CCol md="3">
                            <CLabel htmlFor="selectSm">Employee Type</CLabel>
                        </CCol>
                        <CCol md="8">
                            <Select
                                className="basic-single"
                                isMulti={false}
                                name="classOption"
                                defaultValue={options[0]}
                                options={options}
                                classNamePrefix="select"
                                onChange={(newvalue) => _changeClassification(newvalue, selected)}
                                isClearable={true}
                            />
                        </CCol>
                    </CFormGroup>
                </CCol>
                <CCol lg="6">
                    <ButtonGroup
                        parent={{
                            size: "sm",
                            className: "float-right"
                        }}
                        params={[
                            {
                                Click: () => _selecButton('Add'),
                                bSize: 'sm',
                                bColor: 'dark',
                                bVariant: null,
                                fIcon: 'faPlus',
                                fSize: "1x",
                                fColor: '#fff',
                                bText: 'New Employee',
                                otherBProps: { className: `IconWrapper ${selected === "Add" ? 'btn-selected' : ''}` }
                            },
                            {
                                Click: () => _selecButton('Active'),
                                bSize: 'sm',
                                bColor: 'dark',
                                bVariant: null,
                                fIcon: 'faCheckCircle',
                                fSize: "1x",
                                fColor: '#fff',
                                bText: 'Active',
                                otherBProps: { className: `IconWrapper ${selected === "Active" ? 'btn-selected' : ''}` }

                            },
                            {
                                Click: () => _selecButton('Inactive'),
                                bSize: 'sm',
                                bColor: 'dark',
                                bVariant: null,
                                fIcon: 'faTimesCircle',
                                fSize: "1x",
                                fColor: '#fff',
                                bText: 'Inactive',
                                otherBProps: { className: `IconWrapper ${selected === "Inactive" ? 'btn-selected' : ''}` }
                            }
                        ]}
                    />
                </CCol>
            </CRow>
            <br />
            <CDataTable
                items={employees}
                fields={fields}
                itemsPerPage={20}
                tableFilter
                pagination
                itemsPerPageSelect
                hover
                sorter
                border
                responsive={true}
                scopedSlots={{
                    'Image':
                        (item) => (
                            <td className="text-center">
                                <div className="c-avatar">
                                    <img src={
                                        item.Image === null
                                            ? DEFAULT_IMAGE_URI
                                            : `${server}uploads/profiles/ids/${JSON.parse(item.Image)[0]}`

                                    }
                                        className="c-avatar-img"
                                        alt={item.empNumber}
                                    />
                                    {/* <span className="c-avatar-status bg-success"></span> */}
                                </div>
                            </td>
                        ),
                    'Status':
                        (item) => (
                            <td>
                                <Badges
                                    text={item.status}
                                    color={getBadge(item.status)}
                                />
                            </td>
                        ),
                    'Action':
                        (item) => (
                            <td >
                                <ButtonGroup
                                    parent={{
                                        size: "sm"
                                    }}
                                    params={[
                                        { Click: () => _updateStatus(item.count, item.status === 'Active' ? "Inactive" : 'Active'), bSize: 'sm', bColor: 'dark', bVariant: 'outline', fIcon: item.status === 'Active' ? "faTimesCircle" : 'faCheckCircle', fSize: "1x", fColor: '#346494' },
                                        { Click: () => _handleDelete(item.count, "Deleted"), bSize: 'sm', bColor: 'dark', bVariant: 'outline', fIcon: 'faTrashAlt', fSize: "1x", fColor: '#346494' },
                                        { Click: () => _showViewModal(item), bSize: 'sm', bColor: 'dark', bVariant: 'outline', fIcon: 'faArrowRight', fSize: "1x", fColor: '#346494' },
                                    ]}
                                />
                            </td>
                        ),
                }}
            />
        </>
    );
};


export default Employees;