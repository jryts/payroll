import React, { useEffect, useState } from 'react';
import {
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CRow
} from '@coreui/react';
import { Token } from 'src/api/constants';
import { getforms } from '../logic/FormSlice';

import { useDispatch, useSelector } from 'react-redux';
import TableForms from '../comps/TableForms';



const fields = ['name', 'file', 'status', 'Action']


const FormLists = (props) => {
    const dispatch = useDispatch();
    const token = Token();

    const { forms } = useSelector(state => state.forms);

    useEffect(() => {
        _getforms();
    }, []);


    const _getforms = () => {
        dispatch(getforms({ token: token }));
    }



    return (
        <CRow>
            <CCol xs="12" lg="12">
                <CCard>
                    <CCardHeader>
                        Lists of Forms
                    </CCardHeader>
                    <CCardBody>
                        <TableForms
                            fields={fields}
                            forms={forms}
                            _getforms={_getforms}
                        />
                    </CCardBody>
                </CCard>
            </CCol>
        </CRow>
    );
};



export default FormLists;