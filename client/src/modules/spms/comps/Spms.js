import React, { useEffect, useState } from 'react';
import { CDataTable, CRow, CCol, CLabel, CFormGroup } from '@coreui/react';
import { Token, DEFAULT_IMAGE_URI } from '../../../api/constants';
import { Badges, ButtonGroup, Alertwarning2 } from '../../../common';
import { assignState, reset, resetToaster, ADD_STATE } from '../../../common/CommonSlice';
import { useDispatch, useSelector } from 'react-redux';
import { _decodeData, getBadge } from '../../../api/helpers';
import { format } from 'date-fns';
import { updateStatus } from '../logic/MySpmsSlice';
import SpmsDetails from '../modal/SpmsDetails';


const Spms = (props) => {
    const { fields, mySpmsLists, getLists } = props;
    const { logindata } = useSelector(state => state.login);
    const dispatch = useDispatch();
    const token = Token();

    console.log(mySpmsLists);

    const _updateStatus = async (count, status) => {
        let resp = await updateStatus({ token: token, count: count, status: status, reviewedBy: logindata.username });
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
            await _showToaster({ title: `UPDATING OF SPMS STATUS`, 
                //msg: `Leave Successfully ${status === "2" ? "Approved" : "Disapproved"}.`, 
                msg: `SPMS Successfully ${statusMessage}.`, 
                bgColor: "#346494" });
            getLists()
        } else if (resp === false) {
            await _showToaster({ title: "UPDATING OF SPMS STATUS", 
                msg: "Something went wrong.", 
                bgColor: "#DE6D70" });
        }
    }
    
    const _handleDelete = (Count, Status) => {
        Alertwarning2({
            callback: () => _updateStatus(Count, Status),
            title: 'Remove SPMS?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            confirmButtonText: 'Yes, proceed!',
            showCancelButton: "No, cancel!"
        });
    }


    const _showViewModal = async (SpmsData) => {
        const data = {
            modalTitle: 'SPMS\'s Information',
            content: <SpmsDetails
                LeaveData={SpmsData}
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
        console.log('login role', logindata.roleName);
        const Status = getStatus(item);
        console.log('new status', Status);
        let title = ""; 
        if(logindata.roleName === "President"){
            title = `${Status === "3" ? "Approve" : "Disapprove"}`;
        } else if(logindata.departmentName !== "HRD"){
            title = `${Status === "5" ? "Cancel" : "Restore" }`
        }
        else {
            title = `${Status === "2" ? "For approval" : "Disapprove"}`;
        }
        Alertwarning2({
            callback: () => _updateStatus(item.count, Status),
            title: title + ' SPMS?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            confirmButtonText: 'Yes, proceed!',
            showCancelButton: "No, cancel!"
        });
       
    }
    const getStatus = (item) =>{
        console.log("current Status", item.statusName);
        let status = "1";
        if(logindata.roleName === "President"){
            if(item.statusName === "Applied"){status = "3";}
            else if(item.statusName === "For approval"){status = "3";}
            else if(item.statusName === "Approved"){status = "4";}
            else if(item.statusName === "Disapproved"){status = "3";}
        }else{
            if(item.statusName === "For approval"){
                logindata.departmentName ==="HRD"? status = "4" : status = "5";
            }
            else if(item.statusName === "Applied" || item.statusName === "Disapproved"){status = "2";}
            else if(item.statusName === "Cancelled"){status = "1";}
        }
        console.log("getStatus", status);
        return status;
    }

    return (
        <>
            <CDataTable
                items={mySpmsLists}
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
                    'Name':
                        (item) => (
                            <td>
                                {item.empName}
                            </td>
                        ),
                    'Type':
                        (item) => (
                            <td>
                                {item.typeName}
                            </td>
                        ),
                    'MFO/PAP':
                        (item) => (
                            <td>
                                {item.mfoPap}
                            </td>
                        ),
                    'Success Indicators':
                        (item) => (
                            <td>
                                {item.successIndicators}
                            </td>
                        ),
                    'Actual Accomplishments':
                        (item) => (
                            <td>
                                {item.actualAccomplishments}
                            </td>
                        ),
                    'Q':
                        (item) => (
                            <td>
                                {Number(item.ratingQ).toFixed(2)}
                            </td>
                        ),
                    'E':
                        (item) => (
                            <td>
                                {Number(item.ratingE).toFixed(2)}
                            </td>
                        ),
                    'T':
                        (item) => (
                            <td>
                                {Number(item.ratingT).toFixed(2)}
                            </td>
                        ),
                    'Ave':
                        (item) => (
                            <td>
                                {Number(item.ratingAve).toFixed(2)}
                            </td>
                        ),
                    'Applied Date':
                        (item) => (
                            <td>
                                {format(new Date(item.appliedDate), 'yyyy-MM-dd')}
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
                    'Remarks':
                        (item) => (
                            <td>
                                {item.remarks}
                            </td>
                        ),
                    'Final Rating':
                        (item) => (
                            <td>
                                {Number(item.finalRating).toFixed(2)}
                            </td>
                        ),
                    'Final Adjectival Rating':
                        (item) => (
                            <td>
                                {item.finalWordRating}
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
                                            Click: () =>
                                                _handleStatus(item),
                                            bSize: 'sm',
                                            bColor: 'dark',
                                            bVariant: 'outline',
                                            fIcon: `${item.statusName === "Applied" ?  "faCheck" : 
                                                        item.statusName === "Approved" ? "faTimes" :
                                                        (item.statusName === "For approval" && logindata.roleName !== "President") ? "faTimes" :
                                                         "faCheck"}`, 
                                                        //item.statusName === "Approved" ? "faTimes" : "faCheck",
                                            fSize: "1x",
                                            fColor: '#346494',
                                            otherBProps:{
                                                disabled: ((item.statusName === "Approved" || item.statusName === "Disapproved" || item.statusName === "Cancelled" )
                                                             && logindata.roleName !== "President")
                                            }                                            
                                        }, 
                                        { Click: () => _handleDelete(item.count, "6"), 
                                            bSize: 'sm', 
                                            bColor: 'dark', 
                                            bVariant: 'outline', 
                                            fIcon: 'faTrashAlt', 
                                            fSize: "1x", 
                                            fColor: '#346494',
                                            otherBProps:{
                                                hidden: (!(item.fkEmpNumber === logindata.username  && 
                                                          (item.statusName === "Applied" || item.statusName === "For approval")))
                                            }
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


export default Spms; 