import React, { useState } from 'react';
import { CDataTable, CRow, CCol, CLabel, CFormGroup, CInput, CButton } from '@coreui/react';
import { Token } from '../../../api/constants';
import { ButtonGroup, FontAwesomes } from '../../../common';
import { assignState, reset } from '../../../common/CommonSlice';
import { getLeaveDetailsById, getMonetizedLeaves, getLeavesByEmpType} from '../logic/LeaveSlice';

import { useDispatch, useSelector } from 'react-redux';
import { _decodeData } from '../../../api/helpers';
import Select from 'react-select';
import Monetization from '../modal/Monetization';
import MonetizePlantillas from './MonetizePlantillas';
import LeaveDetailList from '../modal/LeaveDetailList';

const Leaves = (props) => {
    const { options, fields, changeClassification, leaves, classOption, month } = props
    const [selected, setSelected] = useState('');

    const dispatch = useDispatch();
    const token = Token();

    const _showDetailsModal = async (bool, item) => {
        const reqBody = {
            token: token, body: JSON.stringify({
                fkEmpNumber: item.empNumber,
            })
        };
        dispatch(getLeaveDetailsById(reqBody));
        console.log('item',item);
        console.log('reqBody',reqBody);

        const data = {
            modalTitle: `Leave Details List for user ID ${item.empNumber} (${item.firstname} ${item.lastname})`,
            content: <LeaveDetailList
                setSelected={setSelected}
                classOption={classOption}
            />,
            size: 'xl',
            modal: bool,
            setModal: async () => { await dispatch(reset({})) }
        }
        await dispatch(assignState({ slicekey: 'Modal', value: data }));
    }

    const _handleMonetize = async (item) =>{
        //const role = logindata.roleName;
        const reqBody = {
            token: token, body: JSON.stringify({
                fkEmpNumber: item.empNumber,
                period: undefined
            })
        };
        // console.log('item',item);
        // console.log('reqBody',reqBody);
        dispatch(getMonetizedLeaves(reqBody));
        const data = {
            modalTitle: `Leave monetization's Information user ID ${item.empNumber} (${item.firstname} ${item.lastname})`,
            content: <Monetization
                empNumber={item.empNumber}
            />,
            size: 'xl',
            modal: true,
            setModal: function () { dispatch(reset({})) }
        }
        await dispatch(assignState({ slicekey: 'Modal', value: data }));

    }
 
    const _handleMonetizePlantillas = async (item) =>{
        const data = {
            modalTitle: `Generate monthly leave for ${item.empType} ${item.empNumber} (${item.firstname} ${item.lastname})`,
            content: <MonetizePlantillas
                empNumber={item.empNumber}
            />,
            size: 'xl',
            modal: true,
            setModal: function () { dispatch(reset({})) }
        }
        console.log("data", data);
        await dispatch(assignState({ slicekey: 'Modal', value: data }));
        //changeClassification();

    }
  

    const _changeClassification = (newvalue,selected)=>{
        changeClassification(newvalue,selected)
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
                                onChange={(newvalue)=>_changeClassification(newvalue,selected)}
                                isClearable={true}
                            />
                        </CCol>
                    </CFormGroup>
                </CCol>
            </CRow>
            <br />
            <CDataTable
                items={leaves}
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
                    'VL Balance': (item) => ( <td > {item.vlBalance}</td>),
                    'SL Balance': (item) => ( <td > {item.slBalance}</td>),
                    'FL Balance': (item) => ( <td > {item.flBalance}</td>),
                    'Priv Balance': (item) => ( <td > {item.privBalance}</td>),
                    'Action':
                        (item) => (
                            <td >
                                <ButtonGroup
                                    parent={{
                                        size: "sm"
                                    }}
                                    params={[
                                        { Click: () => _handleMonetize(item), 
                                            bSize: 'sm', 
                                            bColor: 'dark', 
                                            bVariant: 'outline', 
                                            fIcon: 'faDollarSign', 
                                            fSize: "1x", 
                                            fColor: '#346494' },
                                        { Click: () => _showDetailsModal(item.count, item), 
                                            bSize: 'sm', 
                                            bColor: 'dark', 
                                            bVariant: 'outline', 
                                            fIcon: 'faList', 
                                            fSize: "1x", 
                                            fColor: '#346494' },
                                        { Click: () => _handleMonetizePlantillas(item), 
                                            bSize: 'sm', 
                                            bColor: 'dark', 
                                            bVariant: 'outline', 
                                            fIcon: 'faPlus', 
                                            fSize: "1x", 
                                            fColor: '#346494',
                                            otherBProps:{
                                                //active: item.empType === "Plantillas",
                                                //disabled: item.empType !== "Plantillas"
                                                hidden: item.empType !== "Plantillas"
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

}

export default Leaves;