import React from 'react'
import { CModal, CModalBody, CModalHeader, CModalTitle } from '@coreui/react'

const Modals = (props) => {
    const {  modalTitle, content,size } = props;
    return (
        <>
            <CModal
                show={props.modal}
                onClose={()=>props.setModal()}
                size={size}
            >
                <CModalHeader closeButton>
                    <CModalTitle>{modalTitle}</CModalTitle>
                </CModalHeader>
                <CModalBody>
                    {content}
                </CModalBody>
            </CModal>
        </>
    )
}


export default Modals;
