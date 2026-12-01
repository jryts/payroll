import React, { useEffect, useState } from 'react';
import { CDataTable, CRow, CCol, CLabel, CFormGroup } from '@coreui/react';
import { Token, DEFAULT_IMAGE_URI } from '../../../api/constants';
import { Badges, ButtonGroup, Alertwarning2 } from '../../../common';
import { assignState, reset, resetToaster, ADD_STATE } from '../../../common/CommonSlice';
import { useDispatch, useSelector } from 'react-redux';
import { _decodeData, getBadge } from '../../../api/helpers';
import { format } from 'date-fns';
import { updateStatus } from '../logic/MyleaveSlice';
import LeaveDetails from '../modal/LeaveDetails';


const Leaves = (props) => {
    const { fields, myleaveLists, getLists } = props;
    const { logindata } = useSelector(state => state.login);
    const dispatch = useDispatch();
    const token = Token();


    const _updateStatus = async (count, status, reviewedBy, isRestored) => {
        let resp = await updateStatus({ token: token, 
                        count: count, 
                        status: status, 
                        reviewedBy:logindata.username, 
                        isRestored:isRestored });
        let statusMessage = "";
        if(status === "5") {statusMessage  = "cancelled";}
        else if (status === "6") {statusMessage  = "removed";}
        else if (status === "1") {statusMessage  = "restored";}

        if(logindata.roleName === "President"){
            statusMessage = `${status === "3" ? "approved" : "disapproved"}`;
        } else {
            statusMessage = `${status === "2" ? "changed to for approval" : "disapproved"}`;
        }                
        if (resp === true) {
            await _showToaster({ title: `UPDATING OF LEAVE STATUS`, 
                //msg: `Leave Successfully ${status === "2" ? "Approved" : "Disapproved"}.`, 
                msg: `Leave Successfully ${statusMessage}.`, 
                bgColor: "#346494" });
                getLists()
        } else if (resp === false) {
            await _showToaster({ title: "UPDATING OF LEAVE", msg: "Something went wrong.", bgColor: "#DE6D70" });
        }
    }

    const _handleDelete = (Count, Status) => {
        Alertwarning2({
            callback: () => _updateStatus(Count, Status),
            title: 'Remove Leave?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            confirmButtonText: 'Yes, proceed!',
            showCancelButton: "No, cancel!"
        });
    }

    const _handleStatus = (Count, Status, reviewedBy, isRestored) => {
        // console.log('Count : ',Count);
        // console.log('Status : ',Status);
        // console.log('reviewedBy : ',reviewedBy);
        // console.log('isRestored : ',isRestored);
        Alertwarning2({
            callback: () => _updateStatus(Count, Status, reviewedBy, isRestored),
            title: `${Status === "5" ? "Cancel" : "Restore"} Leave?`,
            text: "You won't be able to revert this!",
            icon: 'warning',
            confirmButtonText: 'Yes, proceed!',
            showCancelButton: "No, cancel!"
        });
    }

    const _showViewModal = async (LeaveData) => {
        const data = {
            modalTitle: 'Leave\'s Information',
            content: <LeaveDetails
                LeaveData={LeaveData}
            />,
            size: 'lg',
            modal: true,
            setModal: function () { dispatch(reset({})) }
        }
        await dispatch(assignState({ slicekey: 'Modal', value: data }));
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
        <>
            <CDataTable
                items={myleaveLists}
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
                    'Date Applied':
                        (item) => (
                            <td>
                                {format(new Date(item.appliedDate), "MMM d yyyy 'at' h:m a")}
                            </td>
                        ),
                    'From':
                        (item) => (
                            <td>
                                {format(new Date(item.dateFrom), "MMM d yyyy")}
                            </td>
                        ),
                    'To':
                        (item) => (
                            <td>
                                {format(new Date(item.dateTo), "MMM d yyyy")}
                            </td>
                        ),
                    'Status':
                        (item) => (
                            <td>
                                <Badges
                                    text={item.statusName}
                                    color={getBadge(item.statusName)}
                                />
                            </td>
                        ),
                    'reviewedBy':
                        (item) => (
                            <td>

                                {item.reviewedBy === null
                                    ? <Badges
                                        text={"Pending"}
                                        color={getBadge('Pending')}
                                    />
                                    : item.reviewedBy
                                }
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
                                        { Click: () =>
                                                _handleStatus(item.count, item.statusName === "Cancelled" ? "1" : "5", item.empName, item.statusName === "Cancelled" ? true: false),
                                            bSize: 'sm',
                                            bColor: 'dark',
                                            bVariant: 'outline',
                                            fIcon: item.statusName === "Cancelled" ? "faCheck" : "faTimes",
                                            fSize: "1x",
                                            fColor: '#346494',
                                            otherBProps:{
                                                disabled: ((item.statusName === "Approved" || item.statusName === "Disapproved" || item.statusName === "Cancelled" )
                                                             && logindata.roleName !== "President")
                                            }     
                                        },
                                        { Click: () => 
                                            _handleDelete(item.count, "6"), 
                                            bSize: 'sm', 
                                            bColor: 'dark', 
                                            bVariant: 'outline', 
                                            fIcon: 'faTrashAlt', 
                                            fSize: "1x", 
                                            fColor: '#346494',
                                            otherBProps:{
                                                disabled: ((item.statusName === "Approved" || item.statusName === "Disapproved" || item.statusName === "Cancelled" )
                                                             && logindata.roleName !== "President")
                                            }      
                                        },
                                        { Click: () => 
                                            _showViewModal(item), 
                                            bSize: 'sm', 
                                            bColor: 'dark', 
                                            bVariant: 'outline', 
                                            fIcon: 'faArrowRight', 
                                            fSize: "1x", 
                                            fColor: '#346494' 
                                        },
                                    ]}
                                />
                            </td>
                        ),
                }}
            />
        </>
    );
};


export default Leaves;