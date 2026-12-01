import React, {  } from 'react';
import { CDataTable, CRow, CCol, CLabel, CFormGroup, CInput } from '@coreui/react';
import { _decodeData, getBadge } from '../../../api/helpers';
import { format } from 'date-fns';
import { Badges } from '../../../common';

const MonetizedLeaveDetails = (props) => {
    const { fields, monetizedLeaves } = props


    return (
        <>
            <CDataTable
                items={monetizedLeaves}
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
                    'VL Earned': (item) => ( <td > {item.vlEarned}</td>),
                    'VL Used': (item) => ( <td > {item.vlUsed}</td>),
                    'VL Balance': (item) => ( <td > {item.vlBalance}</td>),
                    'SL Earned': (item) => ( <td > {item.slEarned}</td>),
                    'SL Used': (item) => ( <td > {item.slUsed}</td>),
                    'SL Balance': (item) => ( <td > {item.slBalance}</td>),
                }}
            />
        </>
    );

}

export default MonetizedLeaveDetails