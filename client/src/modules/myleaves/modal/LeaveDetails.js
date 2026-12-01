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
import { format } from 'date-fns';
import { FontAwesomes } from 'src/common';

const LeaveDetails = (props) => {
    const { LeaveData } = props

    console.log('LeaveData', LeaveData);

    const init = {
        "Leave Status": LeaveData['statusName'],
        "Reference number": LeaveData['fkCount'],
        "Applied Date": format(new Date(LeaveData['appliedDate']), "MMM d yyyy 'at' h:m a"),
        "Number of days": LeaveData['noOfDays'],
        "From": format(new Date(LeaveData['dateFrom']), "MMM d yyyy"),
        "To": format(new Date(LeaveData['dateTo']), "MMM d yyyy"),
        "Commutation": LeaveData['commutation'],
        "Leave Type": LeaveData['type'],
        "Description": LeaveData['description'],
        "Reviewed By": LeaveData['reviewedBy']
    }

    const [state, setState] = useState(init)

    const _renderEditabledata = () => {
        const tds = Object.entries(state).map((val) => {
            return (
                <tr key={val[0].toUpperCase()}>
                    <td className="text-left" style={{ fontWeight: 'bold' }}>{val[0].toUpperCase()}</td>
                    <td>
                        {val[1]}
                    </td>
                </tr>
            );
        });

        return tds;
    }

    return (
        <CRow>
            <CCol xs="12" lg="12">
                <CCard className={"card-top-border"} >
                    <CCardHeader style={{ fontWeight: 'bold' }}>
                        LEAVE'S INFORMATION
                        <CButton
                            size={'sm'}
                            color={'dark'}
                            variant={'outline'}
                            className="float-right"
                        >
                            <FontAwesomes
                                icon={'faPrint'}
                                size={'sm'}
                                color={'#346494'} />
                        </CButton>
                    </CCardHeader>
                    <CCardBody>
                        <table className="table table-hover mb-0 d-none d-sm-table">
                            <tbody className="thead-light">
                                {_renderEditabledata()}
                            </tbody>
                        </table>
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>
    );
};



export default LeaveDetails;