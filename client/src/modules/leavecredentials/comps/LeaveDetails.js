import React, {  } from 'react';
import { CDataTable, CRow, CCol, CLabel, CFormGroup, CInput } from '@coreui/react';
import { _decodeData, getBadge } from '../../../api/helpers';
import Select from 'react-select';
import { format } from 'date-fns';
import { Badges } from '../../../common';

const LeaveDetails = (props) => {
    const { options, fields, leaveDetails, monthName, changeClassification } = props


    const _changeClassification = (newvalue)=>{
        changeClassification(newvalue);
    }

    return (
        <>
            <CDataTable
                items={leaveDetails}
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
                    'DateFrom':
                        (item) => (
                            <td>{format(new Date(item.dateFrom), 'yyyy-MM-dd')}
                            </td>
                        ),
                    'DateTo':
                        (item) => (
                            <td>{format(new Date(item.dateTo), 'yyyy-MM-dd')}
                            </td>
                        ),
                    'AppliedDate':
                        (item) => (
                            <td>{format(new Date(item.appliedDate), 'yyyy-MM-dd')}
                            </td>
                        ),
                    'ReviewedDate':
                        (item) => (
                            <td>{item.reviewedDate === null ? 
                                <Badges
                                    text={"Pending"}
                                    color={getBadge('Pending')}
                                />
                                :format(new Date(item.reviewedDate), 'yyyy-MM-dd')}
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
                }}
            />
        </>
    );
}

export default LeaveDetails;