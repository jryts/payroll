import React, { useEffect, useState } from 'react';
import { CDataTable, CRow, CCol, CLabel, CFormGroup } from '@coreui/react';
import { Token, DEFAULT_IMAGE_URI } from '../../../api/constants';
import { Badges, ButtonGroup, Alertwarning2 } from '../../../common';
import { assignState, reset, resetToaster, ADD_STATE } from '../../../common/CommonSlice';
import { useDispatch, useSelector } from 'react-redux';
import { _decodeData, getBadge } from '../../../api/helpers';
import { format } from 'date-fns';
import { updateStatus } from '../logic/LeaveApplicationSlice';
import LeaveDetails from '../modal/LeaveDetails';


const LeaveLists = (props) => {
    const { fields, leaveApplications, getLists, reviewedBy } = props;
    const { logindata } = useSelector(state => state.login);
    const dispatch = useDispatch();
    const token = Token();


    const _updateStatus = async (count, status) => {
        let resp = await updateStatus({ token: token, count: count, status: status, reviewedBy: reviewedBy });
        let statusMessage = "";
        if(logindata.roleName === "President"){
            statusMessage = `${status === "3" ? "approved" : "disapproved"}`;
        }else if(logindata.departmentName !== "HRD"){
            statusMessage = `${status === "5" ? "cancelled" : "restored" }`;
        } else {
            statusMessage = `${status === "2" ? "for approval" : "disapproved"}`;
        }
        console.log("statusMessage", statusMessage);
        if (resp === true) {
            await _showToaster({ title: `UPDATING OF LEAVE STATUS`, 
                //msg: `Leave Successfully ${status === "2" ? "Approved" : "Disapproved"}.`, 
                msg: `Leave Successfully ${statusMessage}.`, 
                bgColor: "#346494" });
            getLists()
        } else if (resp === false) {
            await _showToaster({ title: "UPDATING OF LEAVE STATUS", 
                msg: "Something went wrong.", 
                bgColor: "#DE6D70" });
        }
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

    const _handleStatus = (item) => {
        
        console.log('item', item);
        console.log('new status', Status);
        console.log('login role', logindata.roleName);
        const Status = getStatus(item);
        let title = "";
        if(logindata.roleName === "President"){
            title = `${Status === "3" ? "Approve" : "Disapprove"}`;
        } 
        else {
            title = `${Status === "2" ? "For approval" : "Disapprove"}`;
        }
        Alertwarning2({
            callback: () => _updateStatus(item.leaveCount, Status),
            title: title + ' Leave?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            confirmButtonText: 'Yes, proceed!',
            showCancelButton: "No, cancel!"
        });
       
    }
    const getStatus = (item) =>{
        if(logindata.roleName === "President"){
            if(item.statusName === "For approval"){return "3";}
            else if(item.statusName === "Approved"){return "4";}
            else if(item.statusName === "Disapproved"){return "3";}
            else if(item.statusName === "Applied"){return "3";}
        }else{
            if(item.statusName === "For approval"){return "4";}
            else if(item.statusName === "Applied"){return "2";}
            else if(item.statusName === "Disapproved"){return "2";}
        }
    }
    


    return (
        <>
            <CDataTable
                items={leaveApplications}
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
                                        { 
                                            Click: () =>  _handleStatus(item),
                                            bSize: 'sm',
                                            bColor: 'dark',
                                            bVariant: 'outline',
                                            fIcon: `${
                                                item.statusName === "Approved" ?  "faTimes" :  "faCheck" 
                                            }`, //item.statusName === "Approved" ? "faTimes" : "faCheck",
                                            fSize: "1x",
                                            fColor: '#346494',
                                            otherBProps:{
                                                disabled: ((item.statusName === "Approved" || item.statusName === "Disapproved" || item.statusName === "Cancelled" )
                                                             && logindata.roleName !== "President")
                                            }
                                            
                                        }, 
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


export default LeaveLists;