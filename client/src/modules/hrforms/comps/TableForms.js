import React, { useEffect, useState } from 'react';
import { CDataTable, CRow, CCol, CLabel, CButton } from '@coreui/react';
import { Token, DEFAULT_IMAGE_URI } from '../../../api/constants';
import { Badges, ButtonGroup, Alertwarning2 } from '../../../common';
import { assignState, reset, resetToaster, ADD_STATE } from '../../../common/CommonSlice';
import { getforms, updateStatus } from '../logic/FormSlice';
import { useDispatch, connect } from 'react-redux';
import { _decodeData, getBadge } from '../../../api/helpers';
import Select from 'react-select';
import Upload from '../modal/Upload'; 
import { useHistory, useLocation, Link } from 'react-router-dom';
import { FontAwesomes } from '../../../common';
import { server } from 'src/api/local-environment';
import * as FileSaver from "file-saver";
import { api } from '../../../api';
import { site_url } from '../../../api/constants' // './constants';
import axios from 'axios';
import FileDownload from 'js-file-download';


const TableForms = (props) => {
    const { fields, forms, _getforms } = props
    const [selected, setSelected] = useState('Active');

    const dispatch = useDispatch();
    const token = Token();

    const _selecButton = (type) => {
        if (type === "Add") {
            _showAddModal(true);
        }
        setSelected(type);
    }

    const _showAddModal = async (bool) => {
        const data = {
            modalTitle: `Upload new form`,
            content: <Upload

                _getforms={_getforms}
            />,
            size: '',
            modal: bool,
            setModal: async () => { await dispatch(reset({})) }
        }
        await dispatch(assignState({ slicekey: 'Modal', value: data }));
    }

    const _showViewModal = async (empData) => {
        // const data = {
        //     modalTitle: 'Employee\'s Information',
        //     content: <Employee
        //         empData={empData}
        //     />,
        //     size: 'lg',
        //     modal: true,
        //     setModal: function () { dispatch(reset({})) }
        // }
        // await dispatch(assignState({ slicekey: 'Modal', value: data }));
    }

    const _updateStatus = async (count, status) => {
        
        let resp = await updateStatus({ token: token, count: count, status: status });
        console.log(resp);
        if (resp === true) {
            await _showToaster({ title: "UPDATING OF FORM STATUS", msg: "Update Successfull.", bgColor: "#346494" });
          
        } else if (resp === false) {
            await _showToaster({ title: "UPDATING OF FORM STATUS", msg: "Something went wrong.", bgColor: "#DE6D70" });
        } else {
            await _logout();
         }
         _getforms();
    }

    const _logout = (param) => {
        dispatch(reset({}));
    }

    const _handleStatus = (item, Status) => {
        console.log("item",item);
        console.log("status",Status);
        let title = `${Status === "Active" ? "Restore" : "Disable"}`;
        Alertwarning2({
            callback: () => _updateStatus(item, Status),
            title: title + ' Form?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            confirmButtonText: 'Yes, proceed!',
            showCancelButton: "No, cancel!"
        });
       
    }

    const _handleDelete = (Count, Status) => {
        Alertwarning2({
            callback: () => _updateStatus(Count, Status),
            title: 'Remove Form?',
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


    const download1 = (link) => {
        const parsedFile = JSON.parse(link)
        const linkToDl = `${server}uploads/forms/ids/${parsedFile[0]}`

        console.log('linkToDl', linkToDl);
        var element = document.createElement("a");
        var file = new Blob(
            [
                linkToDl
            ],
            { type: "blob" }
        );
        element.href = URL.createObjectURL(file);
        element.download = parsedFile[0];
        element.click();


        // saveAs(
        //     linkToDl,
        //     parsedFile[0]
        //   );
    };
    const download = async (link) => {
        const url=`forms/download?file=${link}`;
        await api.download(url,token)
            .then((res) => {
                console.log(res);
                FileDownload(res.data, `./download/${link}`);
            });
    };

    return (
        <>
            <CRow>
                <CCol lg="12">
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
                                fIcon: 'faFile',
                                fSize: "1x",
                                fColor: '#fff',
                                bText: 'Upload Form',
                                otherBProps: { className: `IconWrapper ${selected === "Add" ? 'btn-selected' : ''}` }
                            }
                        ]}
                    />
                </CCol>
            </CRow>
            <br />
            <CDataTable
                items={forms}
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
                    'Status':
                        (item) => (
                            <td>
                                <Badges
                                    text={item.status}
                                    color={getBadge(item.status)}
                                />
                            </td>
                        ),
                    'file':
                        (item) => (
                            <td >
                                <CButton
                                    disabled ={item.status != "Active"}
                                    size={'sm'}
                                    color={'error'}
                                    variant={'outline'}
                                    onClick={() => download(item.file)}
                                >
                                    <FontAwesomes
                                        icon={'faDownload'}
                                        size={'sm'}
                                        color={'blue'} />
                                </CButton>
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
                                       // { Click: () => _handleStatus(item.count, item.status === 'Active' ? "Inactive" : 'Active'), bSize: 'sm', bColor: 'dark', bVariant: 'outline', fIcon: item.status === 'Active' ? "faTimesCircle" : 'faCheckCircle', fSize: "1x", fColor: '#346494' },
                                        { Click: () => _handleDelete(item.count, "Deleted"), bSize: 'sm', bColor: 'dark', bVariant: 'outline', fIcon: 'faTrashAlt', fSize: "1x", fColor: '#346494' }
                                    ]}
                                />
                            </td>
                        ),
                }}
            />
        </>
    );
};


export default TableForms;