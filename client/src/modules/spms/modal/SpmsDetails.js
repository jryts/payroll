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

const SpmsDetails = (props) => {
    const { SpmsData } = props

    console.log('SpmsData', SpmsData);

    const init = {
        "Leave Status": SpmsData['statusName'],
        "Reference number": SpmsData['fkCount'],
        "Applied Date": format(new Date(SpmsData['appliedDate']), "MMM d yyyy 'at' h:m a"),
        "Commutation": SpmsData['commutation'],
        "Spms Type": SpmsData['type'],
        "Description": SpmsData['description'],
        "Reviewed By": SpmsData['reviewedBy']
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
                        SPMS'S INFORMATION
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



export default SpmsDetails;