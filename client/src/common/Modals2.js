import React from 'react'
import { CModal, CModalBody, CModalHeader, CModalTitle } from '@coreui/react';
import { useDispatch,connect } from 'react-redux';

const Modals = (props) => {
    const {  modalTitle, content,size,modal,setModal } = props.Modal;
    return (
        <>
            <CModal
                show={modal}
                onClose={ async ()=> await setModal()}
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

const getStates = (state)=>{
   return {
     Modal: state.common.Modal
   }
}

export default connect(getStates,null)(Modals);


